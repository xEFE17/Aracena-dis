const C = 'aracena-v4';
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(C);
  await c.addAll(['./', 'manifest.json', 'icono-192.png', 'icono-512.png'].map(u => new Request(u, { cache: 'reload' })));
  const t = 'https://cdn.tailwindcss.com';
  await c.put(t, await fetch(t, { mode: 'no-cors' }));
  await c.addAll(['app', 'auth', 'firestore'].map(n => `https://www.gstatic.com/firebasejs/10.14.1/firebase-${n}.js`));
  await c.addAll(['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js']);
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
