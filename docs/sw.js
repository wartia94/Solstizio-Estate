// Service worker: il tour resta consultabile anche senza connessione
const V = "tour-v11"; // cambiare versione svuota le cache vecchie sui telefoni
const SHELL = ["./", "app.js", "config.js", "manifest.webmanifest", "icons/icon-192.png"];
const SUPA = "https://kyevhlfioefoutemkqwl.supabase.co";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const put = (req, res) => { if (res && !res.redirected && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); } return res; };
const fallback = req => caches.match(req, { ignoreVary: true })
  .then(r => r || (req.mode === "navigate" ? caches.match("./") : null)).then(r => r || Response.error());
// Rete prima, ma con campo debole (trincee, bosco) dopo WAIT ms si usa la copia salvata se c'è;
// la risposta di rete, quando arriva, aggiorna comunque la copia.
const WAIT = 2500;
const networkFirst = req => new Promise(resolve => {
  let done = false; const fin = r => { if (!done && r) { done = true; resolve(r); } };
  fetch(req).then(r => { put(req, r); return r.ok || r.type === "opaque" ? r : caches.match(req, { ignoreVary: true }).then(c => c || r); })
    .then(fin, () => fallback(req).then(r => { done = true; resolve(r); }));
  setTimeout(() => caches.match(req, { ignoreVary: true }).then(fin, () => {}), WAIT);
});
const MAX_FOTO = 150;
const trim = () => caches.open(V).then(c => c.keys().then(ks => { const f = ks.filter(k => (k.url.includes("/img/") || k.url.includes("/storage/v1/object/public/"))); return Promise.all(f.slice(0, Math.max(0, f.length - MAX_FOTO)).map(k => c.delete(k))); }));
const cacheFirst = req => caches.match(req).then(r => r || fetch(req).then(x => { put(req, x); trim(); return x; })).catch(() => Response.error());
const staleWhileRevalidate = req => caches.match(req).then(r => { const f = fetch(req).then(x => put(req, x)).catch(() => r || Response.error()); return r || f; });

self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET") return;
  // richieste con login (area admin): mai in cache, così bozze e dati riservati non restano sul dispositivo
  if (req.headers.has("authorization")) return;
  // pagine riservate: mai in cache
  if (u.origin === location.origin && /\/(admin|statistiche|qr)(\.html|\.js)?$/.test(u.pathname)) return;
  if (u.origin === location.origin && u.pathname.endsWith(".html")) return; // Cloudflare reindirizza i .html: lascia fare al browser
  if (u.origin === location.origin && u.pathname.includes("/img/")) { e.respondWith(cacheFirst(req)); return; }
  if (u.origin === location.origin) { e.respondWith(networkFirst(req)); return; }
  if (u.origin === SUPA && u.pathname.startsWith("/rest/v1/tours")) { e.respondWith(networkFirst(req)); return; }
  if (u.origin === SUPA && u.pathname.startsWith("/storage/v1/object/public/")) { e.respondWith(cacheFirst(req)); return; }
  if (u.host === "fonts.googleapis.com" || u.host === "fonts.gstatic.com") { e.respondWith(staleWhileRevalidate(req)); return; }
});
