/* Nuvio Control Center service worker.
   - Pages and data/*.json: network first (fresh content), cached copy only
     when the network is slow or offline.
   - Versioned CSS/JS/images and Google Fonts: served from cache instantly and
     refreshed in the background.
   - Video and cross-origin requests other than fonts are never touched. */
const CACHE = 'nuvio-cc-v1';
const NETWORK_TIMEOUT_MS = 3500;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('nuvio-cc-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isFont(url) {
  return url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com';
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  const network = fetch(request).then(response => {
    if (response.ok) cache.put(request, response.clone());
    return response;
  });
  const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS));
  try {
    const first = await Promise.race([network, timeout]);
    if (first) return first;
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    return cached || network;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    if (cached) return cached;
    throw error;
  }
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(event.request);
  const refresh = fetch(event.request).then(response => {
    if (response.ok || response.type === 'opaque') cache.put(event.request, response.clone());
    return response;
  });
  if (cached) {
    event.waitUntil(refresh.catch(() => {}));
    return cached;
  }
  return refresh;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    if (isFont(url)) event.respondWith(staleWhileRevalidate(event));
    return;
  }

  if (/\.(mp4|webm)$/i.test(url.pathname)) return;

  if (request.mode === 'navigate' || url.pathname.startsWith('/data/')) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (/\.(css|js|svg|png|jpe?g|webp|woff2?)$/i.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event));
  }
});
