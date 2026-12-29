const C = 'aracena-v13';
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(C);
  await c.addAll(['./', 'manifest.json', 'icono-192.png', 'icono-512.png'].map(u => new Request(u, { cache: 'reload' })));
  const t = 'https://cdn.tailwindcss.com';
  await c.put(t, await fetch(t, { mode: 'no-cors' }));
  await c.addAll(['app', 'auth', 'firestore'].map(n => `https://www.gstatic.com/firebasejs/10.14.1/firebase-${n}.js`));
  await c.addAll(['https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js']);
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
