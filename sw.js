/*
 * Service Worker für den Zeitrechner.
 *
 * Bei JEDER Änderung an einer der zwischengespeicherten Dateien VERSION erhöhen.
 * Der Browser erkennt dann den geänderten Service Worker, lädt alle Dateien neu
 * in einen frischen Cache und löscht den alten.
 */
const VERSION = 'v28';
const CACHE = 'zeitrechner-' + VERSION;

const FILES = [
  './',
  './index.html',
  './Zeitrechner.html',
  './TimeConverter.html',
  './about.html',
  './kalender.html',
  './display.js',
  './calendar.js',
  './caldata.js',
  './fonts/atkinson-hyperlegible-latin-400-normal.woff2',
  './fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  './fonts/lexend-latin-400-normal.woff2',
  './fonts/lexend-latin-700-normal.woff2',
  './fonts/opendyslexic-latin-400-normal.woff2',
  './fonts/opendyslexic-latin-700-normal.woff2',
  './fonts/LICENSE-AtkinsonHyperlegible.txt',
  './fonts/LICENSE-Lexend.txt',
  './fonts/LICENSE-OpenDyslexic.txt',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      // cache: 'reload' umgeht den HTTP-Cache, damit wirklich die neue Version gespeichert wird
      .then(cache => cache.addAll(FILES.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('zeitrechner-') && key !== CACHE)
            .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Cache zuerst (offline-fähig); Query-Parameter ignorieren, z. B. ?source=pwa
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(req).catch(() => {
        // Offline und nicht im Cache: bei Seitenaufrufen die Startseite zeigen
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
