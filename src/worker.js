// Scudo di rete davanti al sito (Cloudflare Workers).
// Le pagine pubbliche e i file statici sono serviti direttamente da Cloudflare, gratis e senza limiti:
// questo codice entra in gioco solo per le pagine riservate e per gli indirizzi che non esistono
// (dove arrivano gli scanner automatici), così un attacco non può consumare la quota del piano gratuito
// a danno dei visitatori.
const SCANNER = /(\.(php\d?|aspx?|jsp|cgi|env|git|sql|bak|old|ini|ya?ml|log|sh|py|rb|config)$)|\/(\.git|\.env|\.aws|\.ssh|wp-|wordpress|phpmyadmin|pma|cgi-bin|vendor|xmlrpc|server-status|actuator|boaform|HNAP1)/i;
const RISERVATE = /^\/(admin|statistiche|qr)(\.html|\.js)?\/?$/;

const testo = (status, extra = {}) => new Response(status === 429 ? "Troppe richieste: riprova tra un minuto." : status === 405 ? "Metodo non consentito." : "Non trovato.", {
  status,
  headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...extra },
});

async function consentito(limiter, chiave) {
  if (!limiter) return true; // in locale o se la protezione non è configurata il sito resta raggiungibile
  try { return (await limiter.limit({ key: chiave })).success; } catch { return true; }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ip = request.headers.get("cf-connecting-ip") || "sconosciuto";

    if (request.method !== "GET" && request.method !== "HEAD") return testo(405, { allow: "GET, HEAD" });
    if (url.pathname.length > 300 || url.search.length > 600) return testo(404);

    if (SCANNER.test(url.pathname)) {
      // gli scanner ricevono subito un 404 e, se insistono, un 429
      return (await consentito(env.LIMITE_SCANNER, ip)) ? testo(404) : testo(429, { "retry-after": "60" });
    }

    const riservata = RISERVATE.test(url.pathname);
    if (!(await consentito(riservata ? env.LIMITE_RISERVATE : env.LIMITE_SITO, ip))) return testo(429, { "retry-after": "60" });

    const res = await env.ASSETS.fetch(request);
    if (!riservata) return res;
    const r = new Response(res.body, res);
    r.headers.set("cache-control", "no-store");
    r.headers.set("x-frame-options", "DENY");
    r.headers.set("x-robots-tag", "noindex, nofollow");
    return r;
  },
};
