const CACHE = 'qasedak-v61-romantic-home-cachefix';
const FILES = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './qasedak-home-romantic.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Always revalidate the app shell and registration code in installed PWAs.
  const isCritical = event.request.mode === 'navigate'
    || /\/app\.js(?:$|\?)/.test(url.pathname + url.search)
    || url.pathname.endsWith('/index.html')
    || /\/style\.css(?:$|\?)/.test(url.pathname + url.search);

  if (isCritical) {
    event.respondWith(
      fetch(new Request(event.request, { cache: 'no-store' }))
        .then(response => response)
        .catch(() => caches.match(event.request).then(cached =>
          cached || (event.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())
        ))
    );
    return;
  }

  event.respondWith(
    fetch(event.request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match(event.request).then(cached => {
      if (cached) return cached;
      if (event.request.mode === 'navigate') return caches.match('./index.html');
      return Response.error();
    }))
  );
});
