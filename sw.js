var CACHE_NAME = 'shopeefood-pwa-v3';
var PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isNavigationOrIndex(request, url) {
  if (request.mode === 'navigate') return true;
  var path = url.pathname || '';
  return path.endsWith('/') || path.endsWith('/index.html');
}

function isStaticAsset(url) {
  var path = url.pathname || '';
  return (
    path.endsWith('/manifest.json') ||
    path.indexOf('/icons/') !== -1 ||
    path.indexOf('/fonts/') !== -1
  );
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (!req || req.method !== 'GET') return;

  var url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Network-First, fallback to Cache for ./ and index.html
  if (isNavigationOrIndex(req, url)) {
    event.respondWith(
      fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
        if (!res || !res.ok) return res;
        var cleanPromise = res.redirected
          ? res.blob().then(function (body) {
              return new Response(body, {
                status: res.status,
                statusText: res.statusText,
                headers: res.headers
              });
            })
          : Promise.resolve(res);
        return cleanPromise.then(function (cleanRes) {
          if (cleanRes.type === 'basic' || cleanRes.type === 'default') {
            var copyA = cleanRes.clone();
            var copyB = cleanRes.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(req, copyA);
              cache.put('./index.html', copyB);
            });
          }
          return cleanRes;
        });
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match('./index.html');
        }).then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  // Stale-While-Revalidate for manifest.json, icons, and fonts
  if (isStaticAsset(url)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.match(req, { ignoreSearch: true }).then(function (cached) {
          var networkFetch = fetch(req).then(function (res) {
            if (res && res.ok) {
              cache.put(req, res.clone());
            }
            return res;
          }).catch(function () {
            return cached;
          });
          return cached || networkFetch;
        });
      })
    );
    return;
  }

  // Default same-origin GET: Network with cache fallback
  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(req, copy);
        });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true });
    })
  );
});
