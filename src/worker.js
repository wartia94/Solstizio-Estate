// Scudo di rete davanti al sito (Cloudflare Workers).
// Le pagine pubbliche, i file statici e gli indirizzi inesistenti (pagina 404) sono serviti direttamente
// da Cloudflare, gratis e senza limiti: questo codice gira solo per le pagine riservate (admin, statistiche, QR).
// Un flusso di richieste verso quelle pagine può comunque consumare la quota giornaliera del piano gratuito
// e renderle irraggiungibili fino al giorno dopo, senza toccare il sito pubblico; contro questo serve un dominio
// proprio con le regole WAF di Cloudflare.
const SCANNER = /(\.(php\d?|aspx?|jsp|cgi|env|git|sql|bak|old|ini|ya?ml|log|sh|py|rb|config)$)|\/(\.git|\.env|\.aws|\.ssh|wp-|wordpress|phpmyadmin|pma|cgi-bin|vendor|xmlrpc|server-status|actuator|boaform|HNAP1)/i;
const RISERVATE = /^\/(admin|statistiche|qr)(\.html|\.js)?\/?$/;

const testo = (status, extra = {}) => new Response(status === 429 ? "Troppe richieste: riprova tra un minuto." : status === 405 ? "Metodo non consentito." : "Non trovato.", {
  status,
  headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...extra },
});

// IPv6: chi attacca controlla di solito un intero blocco /64, quindi si limita il blocco e non il singolo indirizzo
function chiaveIp(ip) {
  if (!ip) return "sconosciuto";
  if (!ip.includes(":")) return ip;
  const [testa, coda = ""] = ip.split("::");
  const a = testa ? testa.split(":") : [], b = coda ? coda.split(":") : [];
  const gruppi = ip.includes("::") ? [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill("0"), ...b] : a;
  return gruppi.slice(0, 4).map(g => g.toLowerCase().replace(/^0+(?=.)/, "")).join(":") + "::/64";
}

async function consentito(limiter, chiave, tipo, percorso) {
  if (!limiter) return true; // in locale o se la protezione non è configurata il sito resta raggiungibile
  try {
    const ok = (await limiter.limit({ key: chiave })).success;
    // un registro su dieci: basta per vedere un attacco senza consumare la quota dei log
    if (!ok && Math.random() < 0.1) console.log(JSON.stringify({ evento: "limite_superato", tipo, chiave, percorso }));
    return ok;
  } catch (e) {
    console.error(JSON.stringify({ evento: "errore_limite", tipo, messaggio: String(e?.message || e) }));
    return true;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ip = chiaveIp(request.headers.get("cf-connecting-ip"));

    if (request.method !== "GET" && request.method !== "HEAD") return testo(405, { allow: "GET, HEAD" });
    if (url.pathname.length > 300 || url.search.length > 600) return testo(404);

    if (SCANNER.test(url.pathname)) {
      // gli scanner ricevono subito un 404 e, se insistono, un 429
      return (await consentito(env.LIMITE_SCANNER, ip, "scanner", url.pathname)) ? testo(404) : testo(429, { "retry-after": "60" });
    }

    const riservata = RISERVATE.test(url.pathname);
    if (!(await consentito(riservata ? env.LIMITE_RISERVATE : env.LIMITE_SITO, ip, riservata ? "riservate" : "sito", url.pathname))) return testo(429, { "retry-after": "60" });

    const res = await env.ASSETS.fetch(request);
    if (!riservata) return res;
    const r = new Response(res.body, res);
    r.headers.set("cache-control", "no-store");
    r.headers.set("x-frame-options", "DENY");
    r.headers.set("x-robots-tag", "noindex, nofollow");
    return r;
  },
};
