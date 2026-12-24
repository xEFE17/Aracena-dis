const C = 'aracena-v1';
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(C);
  await c.addAll(['./', 'manifest.json', 'icono-192.png', 'icono-512.png']);
  const t = 'https://cdn.tailwindcss.com';
  await c.put(t, await fetch(t, { mode: 'no-cors' }));
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
