// Service Worker — Bazar-PIQ PWA Bridge
var CACHE = 'bazarpiq-v1';
var ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-96.png',
  '/icon-192.png',
  '/icon-512.png'
];

// Instalar — guardar assets en caché
self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(cache){
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activar — limpiar cachés viejos
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(
        keys.filter(function(k){ return k !== CACHE; })
            .map(function(k){ return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

// Fetch — servir desde caché, caer a red si no hay
self.addEventListener('fetch', function(e){
  e.respondWith(
    caches.match(e.request).then(function(cached){
      return cached || fetch(e.request);
    })
  );
});