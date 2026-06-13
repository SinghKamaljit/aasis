// ਆਸੀਸ Service Worker
const CACHE = 'aasis-v2';
const FILES = [
  './index.html',
  './Moolmantra.m4a',
  './Aekae Aekae Aek tu hi.m4a',
  './Dharam Rai.m4a',
  './icon-192.png',
  './icon-512.png'
];

// Install — cache all files
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES))
  );
  self.skipWaiting();
});

// Activate — delete old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — serve from cache, fall back to network
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
