
const CACHE = 'k-merch-store-v2';

const ARCHIVOS = [
  './',
  './index.html',
  './catalogo.html',
  './producto.html',
  './carrito.html',
  './contacto.html',
  './404.html',
  './manifest.json',

  './css/variables.css',
  './css/base.css',
  './css/components.css',
  './css/pages.css',

  './js/main.js',
  './js/inicio.js',
  './js/catalogo.js',
  './js/producto.js',
  './js/carrito.js',
  './js/contacto.js',

  './data/productos.json',

  './img/p1.svg',
  './img/p2.svg',
  './img/p3.svg',
  './img/p4.svg',
  './img/p5.svg',
  './img/p6.svg',
  './img/p7.svg',
  './img/p8.svg',

  './icons/icon-192.png',
  './icons/icon-512.png'
];

// Instalación: guarda los archivos disponibles
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(async cache => {
      const resultados = await Promise.all(
        ARCHIVOS.map(async archivo => {
          try {
            const url = new URL(archivo, self.registration.scope);
            const respuesta = await fetch(url);

            if (respuesta.ok) {
              await cache.put(url, respuesta);
            } else {
              console.warn('No se pudo guardar:', archivo);
            }
          } catch (error) {
            console.warn('Error al guardar:', archivo, error);
          }
        })
      );
    })
  );

  self.skipWaiting();
});

// Activación: elimina cachés anteriores
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Responde desde caché y guarda recursos nuevos
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(async respuestaCache => {
      if (respuestaCache) return respuestaCache;

      try {
        const respuestaRed = await fetch(event.request);

        if (respuestaRed.ok) {
          const cache = await caches.open(CACHE);
          cache.put(event.request, respuestaRed.clone());
        }

        return respuestaRed;
      } catch (error) {
        if (event.request.mode === 'navigate') {
          return (
            await caches.match(
              new URL('./index.html', self.registration.scope)
            )
          ) || Response.error();
        }

        return Response.error();
      }
    })
  );
});
