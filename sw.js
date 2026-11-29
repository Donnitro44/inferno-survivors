// Hilfsprogramm im Hintergrund (Service Worker): holt immer zuerst die neueste Version aus dem Internet.
// Ohne Internet wird die zuletzt geladene Version aus dem Zwischenspeicher genommen, damit das Spiel auch offline startet.
const SPEICHER = 'inferno-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.ok) { const k = r.clone(); caches.open(SPEICHER).then(c => c.put(e.request, k)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
