/* Travel Maker service worker.
 *
 * Caches the app shell and the four pages so the site opens with no network, and
 * keeps the booking endpoint out of the cache entirely: anything that is not a
 * GET is left alone, so a form submit is never replayed from or written to the
 * cache, and script.google.com is always fetched live.
 */
const VERSION = 'travel-maker-v19';
const SHELL = [
  '/',
  '/index.html',
  '/apartment/',
  '/transport/',
  '/venue/',
  '/app.js',
  '/app.css',
  '/kit.css',
  '/footer-fix.js',
  '/video-band.js',
  '/video/egypt-poster.jpg',
  '/manifest.webmanifest',
  '/icons/app-icon-192.png',
  '/icons/app-icon-512.png',
  '/icons/app-icon-maskable-512.png',
  '/icons/app-icon-180.png',
  '/icons/favicon-32.png'
];
const LIVE_ONLY = ['script.google.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(new Request(url, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (LIVE_ONLY.indexOf(url.hostname) >= 0) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match(request)
          .then((hit) => hit || caches.match(url.origin + url.pathname) || caches.match('/'))
          .then((hit) => hit || Response.error()))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
        return response;
      });
    })
  );
});
