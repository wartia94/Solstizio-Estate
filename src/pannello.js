// Invio degli eventi dello scudo al pannello Scudo (la console SaaS).
//
// Non cambia nulla della protezione: lo scudo (src/worker.js) decide come sempre, qui mandiamo
// soltanto una copia dell'esito di ogni richiesta che passa dal Worker, così il traffico delle
// pagine protette compare nel pannello. Nota: le pagine pubbliche e i file statici sono serviti
// direttamente da Cloudflare e non passano dal Worker, quindi nel pannello si vede la superficie
// protetta (pagine riservate, /api, /img, scanner, indirizzi inesistenti), non ogni visita pubblica.
//
// È tutto "best effort" e non blocca mai la risposta (gira in ctx.waitUntil).
//
// Si accende impostando tre valori: l'indirizzo del pannello e la chiave del sito come variabili
// (wrangler.jsonc), e il segreto del sito come secret in Cloudflare:
//   npx wrangler secret put SCUDO_PANNELLO_SECRET
// Senza il segreto non viene inviato nulla: il segreto è l'interruttore.
//
// Privacy: al pannello arriva solo il PERCORSO senza la query (niente parametri), l'indirizzo IP,
// lo user-agent e l'esito. Nessun dato dei tour o del database lascia il Worker.

let tokenPromise = null;

function base64url(buffer) {
  let s = "";
  for (const b of new Uint8Array(buffer)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Token per le API del pannello: chiave pubblica + HMAC del segreto del sito (come fa scudo-ai).
async function creaToken(siteKey, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("scudo-api-v1:" + siteKey));
  return siteKey + "." + base64url(sig);
}

/**
 * Traduce l'esito dello scudo (stato della risposta + se era uno scanner) in azione/categoria del pannello.
 * @param {number} status stato HTTP della risposta
 * @param {boolean} scannerHit la richiesta cercava file sensibili (.env, .git, wp-login…)
 */
export function classifica(status, scannerHit) {
  if (scannerHit) return { action: "block", category: "scraper", signals: ["probe.sensitive"], score: 85 };
  if (status === 429) return { action: "limit", category: "automation", signals: ["traffico:limite"], score: 70 };
  if (status === 405) return { action: "block", category: "automation", signals: ["metodo:non_consentito"], score: 60 };
  if (status === 403) return { action: "block", category: "automation", signals: ["origine:estranea"], score: 55 };
  return { action: "allow", category: "", signals: [], score: 0 };
}

/**
 * Costruisce l'evento nel formato del pannello.
 * @param {Request} request @param {URL} url @param {number} status @param {boolean} scannerHit
 */
export function mappaEvento(request, url, status, scannerHit) {
  const c = classifica(status, scannerHit);
  return {
    ts: Date.now(),
    enforced: c.action,
    action: c.action,
    category: c.category,
    verified: false,
    score: c.score,
    path: url.pathname, // solo il percorso, mai la query
    ip: request.headers.get("cf-connecting-ip") || "",
    ua: request.headers.get("user-agent") || "",
    signals: c.signals,
  };
}

/** Cosa mandare: tutto ciò che non è un semplice "passa", e un campione del traffico normale. */
export function daRiportare(ev) {
  if (ev.enforced !== "allow") return true;
  return Math.random() < 0.02;
}

/**
 * Invia (senza attendere) l'evento al pannello. Non fa nulla se il pannello non è configurato.
 * @param {Record<string,string>} env
 * @param {{ waitUntil?: (p: Promise<unknown>) => void }} ctx
 * @param {Request} request @param {URL} url @param {number} status @param {boolean} scannerHit
 */
export function inviaEvento(env, ctx, request, url, status, scannerHit) {
  const siteKey = env.SCUDO_PANNELLO_SITE_KEY;
  const secret = env.SCUDO_PANNELLO_SECRET;
  const api = env.SCUDO_PANNELLO_API;
  if (!siteKey || !secret || !api) return; // pannello non configurato: nessun invio

  let ev;
  try {
    ev = mappaEvento(request, url, status, scannerHit);
  } catch {
    return;
  }
  if (!daRiportare(ev)) return;

  const invio = (async () => {
    try {
      const tok = await (tokenPromise ||= creaToken(siteKey, secret));
      await fetch(api.replace(/\/+$/, "") + "/v1/events", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + tok },
        body: JSON.stringify({ events: [ev] }),
      });
    } catch {
      // La telemetria non deve mai rompere il sito: ignoriamo ogni errore di rete.
    }
  })();

  if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(invio);
}
