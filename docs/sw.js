// Service worker: il tour resta consultabile anche senza connessione
const V = "tour-v2";
const SHELL = ["./", "app.js", "config.js", "manifest.webmanifest", "icons/icon-192.png"];
const SUPA = "https://kyevhlfioefoutemkqwl.supabase.co";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const put = (req, res) => { if (res && !res.redirected && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); } return res; };
const networkFirst = req => fetch(req).then(r => put(req, r)).catch(() => caches.match(req, { ignoreVary: true })
  .then(r => r || (req.mode === "navigate" ? caches.match("./") : null)).then(r => r || Response.error()));
const cacheFirst = req => caches.match(req).then(r => r || fetch(req).then(x => put(req, x)));
const staleWhileRevalidate = req => caches.match(req).then(r => { const f = fetch(req).then(x => put(req, x)).catch(() => r); return r || f; });

self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET") return;
  // pagine riservate: mai in cache
  if (u.origin === location.origin && /\/(admin|statistiche|qr)(\.html|\.js)?$/.test(u.pathname)) return;
  if (u.origin === location.origin && u.pathname.endsWith(".html")) return; // Cloudflare reindirizza i .html: lascia fare al browser
  if (u.origin === location.origin) { e.respondWith(networkFirst(req)); return; }
  if (u.origin === SUPA && u.pathname.startsWith("/rest/v1/tours")) { e.respondWith(networkFirst(req)); return; }
  if (u.origin === SUPA && u.pathname.startsWith("/storage/v1/object/public/")) { e.respondWith(cacheFirst(req)); return; }
  if (u.host === "fonts.googleapis.com" || u.host === "fonts.gstatic.com") { e.respondWith(staleWhileRevalidate(req)); return; }
});
