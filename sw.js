/* Tarqatish ERP: sahifa internetsiz ham ochilsin. Ma'lumot bu yerda saqlanmaydi (u index.html dagi navbat va keshda). */
const C = 'erp-v1', CDN = ['https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add('./').then(() => Promise.allSettled(CDN.map(u => c.add(u)))))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate' && u.origin === location.origin) e.respondWith(page(r));
  else if (CDN.includes(r.url)) e.respondWith(caches.match(r.url).then(x => x || fetch(r)));
});
/* avval yangi nusxa; internet yo'q yoki 6 soniyada javob bo'lmasa — saqlangan sahifa */
async function page(r) {
  const c = await caches.open(C), net = fetch(r).then(x => { if (x.ok) c.put('./', x.clone()); return x; });
  const slow = new Promise(ok => setTimeout(ok, 6000)).then(() => c.match('./')).then(x => x || net);
  try { return await Promise.race([net, slow]); } catch (x) { return (await c.match('./')) || Response.error(); }
}
