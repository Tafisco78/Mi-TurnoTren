// sw.js — Service Worker de TrenTurnos v5
// Fichier importé depuis CALENDARIO

const CACHE_NAME = 'trenturnos-v3';
const URLS_A_GUARDAR = ['./', './index.html'];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(URLS_A_GUARDAR).catch(function() {
        // Ne pas interrompre l'installation si une URL est inaccessible.
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(nombres) {
      return Promise.all(
        nombres.filter(function(n) { return n !== CACHE_NAME; })
          .map(function(n) { return caches.delete(n); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(event) {
  if(event.request.method !== 'GET') { return; }

  event.respondWith(
    fetch(event.request)
      .then(function(respuesta) {
        if(respuesta && respuesta.ok) {
          var copia = respuesta.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(event.request, copia).catch(function() {});
          });
        }
        return respuesta;
      })
      .catch(function() {
        return caches.match(event.request).then(function(match) {
          if(match) return match;
          return caches.match('./');
        });
      })
  );
});

/* Notifications push */
self.addEventListener('push', function(event) {
  var datos = {};
  try { datos = event.data ? event.data.json() : {}; } catch(e) { datos = {}; }
  var titulo = datos.titulo || 'TrenTurnos';
  var opciones = {
    body: datos.cuerpo || '',
    data: { url: datos.url || './' },
    tag: 'trenturnos-aviso',
    renotify: true
  };
  event.waitUntil(self.registration.showNotification(titulo, opciones));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  var destino = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(listaClientes) {
      for(var i=0; i<listaClientes.length; i++) {
        if('focus' in listaClientes[i]) return listaClientes[i].focus();
      }
      if(clients.openWindow) return clients.openWindow(destino);
    })
  );
});
