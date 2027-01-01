// Saves the whole game on the phone so it opens with no internet.
// Change VERSION whenever any file changes, or phones keep the old copy.
const PREFIX = 'loudmouth-';
const VERSION = PREFIX + 'v6';
const FILES = ['./', 'index.html', 'style.css', 'download.html', 'manifest.webmanifest', 'js/app.js', 'js/game.js', 'js/cards.js', 'js/screens.js', 'js/sound.js', 'fonts/big-shoulders-display.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  const fresh = FILES.map((file) => new Request(file, { cache: 'reload' }));
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(fresh)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request)));
});
