// Scudo di rete davanti al sito (Cloudflare Workers).
import { inviaEvento } from "./pannello.js";
// Le pagine pubbliche, i file statici e gli indirizzi inesistenti (pagina 404) sono serviti direttamente
// da Cloudflare, gratis e senza limiti: questo codice gira solo per le pagine riservate (admin, statistiche, QR), per i testi del tour (/api) e per le foto (/img).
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

// ---- Contenuti del tour e foto passano da qui ----
// Il sito chiede il tour a /api/tour e le foto a /img/...: chi visita non parla direttamente con il database.
// Con la chiave segreta SUPABASE_SECRET_KEY (impostata come "Secret" in Cloudflare) il database e l'archivio foto
// possono restare chiusi al pubblico; senza chiave si usa la chiave pubblica, così il sito funziona comunque.
const SLUG = /^[a-z0-9-]{1,80}$/;
const FOTO = /^\/img\/([a-z0-9-]{1,80}\/[0-9a-f-]{36}-\d{10,16}\.(?:jpg|png|webp))$/;
const json = (dati, status = 200, extra = {}) => new Response(JSON.stringify(dati), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff", "cross-origin-resource-policy": "same-origin", ...extra },
});

async function supabase(env, percorso, init = {}) {
  const chiave = env.SUPABASE_SECRET_KEY || env.SUPABASE_PUBLISHABLE_KEY;
  // solo l'intestazione apikey: Supabase la trasforma in un accesso interno (la chiave non va mai al browser)
  return fetch(env.SUPABASE_URL + percorso, { ...init, headers: { apikey: chiave, ...(init.headers || {}) } });
}

async function tour(env, slug) {
  if (env.SUPABASE_SECRET_KEY) {
    const r = await supabase(env, "/rest/v1/rpc/tour_pubblico", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ p_slug: slug }) });
    if (!r.ok) throw new Error("rpc " + r.status);
    return r.json();
  }
  const r = await supabase(env, `/rest/v1/tours?slug=eq.${encodeURIComponent(slug)}&select=museo,titolo,intro,lingua,lingue_extra,traduzioni,sezioni,bibliografia,tappe(*)&tappe.order=ordine`);
  if (!r.ok) throw new Error("rest " + r.status);
  const d = await r.json();
  return Array.isArray(d) ? d[0] || null : null;
}

async function elencoTour(env) {
  if (env.SUPABASE_SECRET_KEY) {
    const r = await supabase(env, "/rest/v1/rpc/tours_pubblicati", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
    if (!r.ok) throw new Error("rpc " + r.status);
    return r.json();
  }
  const r = await supabase(env, "/rest/v1/tours?select=slug,titolo,museo,tappe(id,ordine,titolo,sala,sezione)&tappe.order=ordine&order=created_at");
  if (!r.ok) throw new Error("rest " + r.status);
  return r.json();
}

async function servi(request, env, ctx, crea, ttl) {
  // copia nella cache di Cloudflare: un flusso di richieste non arriva al database
  const cache = caches.default, chiave = new Request(new URL(request.url).toString(), { method: "GET" });
  const c = await cache.match(chiave);
  if (c) return c;
  const r = await crea();
  if (r.ok) {
    const copia = r.clone();
    copia.headers.set("cache-control", `public, max-age=${ttl}`);
    ctx.waitUntil(cache.put(chiave, copia));
  }
  return r;
}

function estraneo(request, url) {
  // foto e testi mostrati dentro altri siti: i browser dichiarano da dove parte la richiesta
  if (request.headers.get("sec-fetch-site") === "cross-site") return true;
  const ref = request.headers.get("referer");
  if (ref) { try { return new URL(ref).host !== url.host; } catch { return true; } }
  return false;
}

async function api(request, env, ctx, url, ip) {
  if (!(await consentito(env.LIMITE_API, ip, "api", url.pathname))) return testo(429, { "retry-after": "60" });
  if (estraneo(request, url)) return json({ errore: "non consentito" }, 403);
  const elenco = url.pathname === "/api/tours", slug = url.searchParams.get("tour") || "";
  if (!elenco && !SLUG.test(slug)) return json({ errore: "tour non valido" }, 400);
  const r = await servi(request, env, ctx, async () => {
    try {
      const t = elenco ? await elencoTour(env) : await tour(env, slug);
      return t ? json(t, 200, { "cache-control": "no-cache" }) : json({ errore: "tour non trovato" }, 404, { "cache-control": "no-store" });
    } catch (e) {
      console.error(JSON.stringify({ evento: "errore_tour", messaggio: String(e?.message || e) }));
      return json({ errore: "servizio non disponibile" }, 502, { "cache-control": "no-store" });
    }
  }, 60);
  const out = new Response(r.body, r); out.headers.set("cache-control", "no-cache");
  // dice solo quale accesso è in uso (mai la chiave): utile per verificare la configurazione
  out.headers.set("x-accesso-dati", env.SUPABASE_SECRET_KEY ? (String(env.SUPABASE_SECRET_KEY).startsWith("sb_secret_") ? "chiave-segreta" : "chiave-segreta-formato-strano") : "chiave-pubblica");
  return out;
}

async function foto(request, env, ctx, url, ip, percorso) {
  if (!(await consentito(env.LIMITE_FOTO, ip, "foto", url.pathname))) return testo(429, { "retry-after": "60" });
  if (estraneo(request, url)) return testo(403);
  const r = await servi(request, env, ctx, async () => {
    const enc = percorso.split("/").map(encodeURIComponent).join("/");
    let up;
    if (env.SUPABASE_SECRET_KEY) {
      // solo foto di tappe pubblicate: le foto delle bozze restano nell'archivio chiuso
      const ok = await supabase(env, "/rest/v1/rpc/immagine_pubblica", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ p_path: percorso }) });
      if (!ok.ok || (await ok.json()) !== true) return testo(404);
      up = await supabase(env, "/storage/v1/object/authenticated/tour-immagini/" + enc);
    } else {
      up = await fetch(env.SUPABASE_URL + "/storage/v1/object/public/tour-immagini/" + enc);
    }
    const tipo = up.headers.get("content-type") || "";
    if (!up.ok || !/^image\/(jpeg|png|webp)$/.test(tipo)) return testo(404);
    return new Response(up.body, { headers: {
      "content-type": tipo, "cache-control": "public, max-age=86400", "x-content-type-options": "nosniff",
      // i browser non mostrano la foto dentro pagine di altri siti
      "cross-origin-resource-policy": "same-origin", "content-disposition": "inline",
    } });
  }, 3600);
  return r;
}

async function gestisci(request, env, ctx) {
    const url = new URL(request.url);
    const ip = chiaveIp(request.headers.get("cf-connecting-ip"));

    if (request.method !== "GET" && request.method !== "HEAD") return testo(405, { allow: "GET, HEAD" });
    if (url.pathname.length > 300 || url.search.length > 600) return testo(404);

    if (SCANNER.test(url.pathname)) {
      // gli scanner ricevono subito un 404 e, se insistono, un 429
      return (await consentito(env.LIMITE_SCANNER, ip, "scanner", url.pathname)) ? testo(404) : testo(429, { "retry-after": "60" });
    }

    if (url.pathname === "/api/stato") {
      // solo quale accesso è in uso, mai la chiave
      const k = env.SUPABASE_SECRET_KEY;
      return json({ accesso: !k ? "chiave-pubblica" : String(k).trim().startsWith("sb_secret_") ? "chiave-segreta" : "chiave-segreta-non-riconosciuta" }, 200, { "cache-control": "no-store" });
    }
    if (url.pathname === "/api/tour" || url.pathname === "/api/tours") return api(request, env, ctx, url, ip);
    const f = FOTO.exec(url.pathname);
    if (f) return foto(request, env, ctx, url, ip, f[1]);
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/img/")) return testo(404);

    const riservata = RISERVATE.test(url.pathname);
    if (!(await consentito(riservata ? env.LIMITE_RISERVATE : env.LIMITE_SITO, ip, riservata ? "riservate" : "sito", url.pathname))) return testo(429, { "retry-after": "60" });

    const res = await env.ASSETS.fetch(request);
    if (!riservata) return res;
    const r = new Response(res.body, res);
    r.headers.set("cache-control", "no-store");
    r.headers.set("x-frame-options", "DENY");
    r.headers.set("x-robots-tag", "noindex, nofollow");
    return r;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const scanner = SCANNER.test(url.pathname);
    const res = await gestisci(request, env, ctx);
    // Copia dell'esito al pannello Scudo (best effort, non cambia la risposta).
    inviaEvento(env, ctx, request, url, res.status, scanner);
    return res;
  },
};
