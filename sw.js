self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('dguv68-cache-v1').then(cache => {
      return cache.addAll([
        './index.html',
        './manifest.json',
        // Fügen Sie hier weitere wichtige Ressourcen hinzu (z.B. CSS, Logo)
        // './style.css',
        // './icon-192.png'
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});