const CACHE_NAME = 'rbx-toolkit-v1';
const ASSETS = [
  '/Roblox-Toolkit/',
  '/Roblox-Toolkit/index.html',
  '/Roblox-Toolkit/app.js',
  '/Roblox-Toolkit/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
