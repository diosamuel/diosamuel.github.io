const CACHE = 'diosamuel-v3';
const ASSETS = [
  './',
  './index.html',
  './pwa.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './bg.png',
  './arah.mp3',
  './design.css',
  './script.js',

  './dp-700-mockup/index.html',
  './dp-700-mockup/cheatsheet.html',
  './dp-700-mockup/cheatsheet.js',
  './dp-700-mockup/flashcards.html',
  './dp-700-mockup/glossary.html',
  './dp-700-mockup/glossary.js',
  './dp-700-mockup/questions.js',

  './certyiq-dp-700/index.html',
  './certyiq-dp-700/app.js',
  './certyiq-dp-700/data.js',
  './certyiq-dp-700/styles.css',

  './aws-ccp-mockup/index.html',
  './aws-ccp-mockup/cheatsheet.html',
  './aws-ccp-mockup/cheatsheet.js',
  './aws-ccp-mockup/flashcards.html',
  './aws-ccp-mockup/glossary.html',
  './aws-ccp-mockup/glossary.js',
  './aws-ccp-mockup/questions.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// Network-first for pages, scripts and styles so deployed updates are picked up
// immediately. Static assets use cache-first with a background refresh.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const networkFirst = req.mode === 'navigate' || /\.(html|js|css|json)$/.test(url.pathname);

    if (networkFirst) {
      try {
        const res = await fetch(req);
        if (res && res.ok && res.type === 'basic') {
          cache.put(req, res.clone()).catch(() => {});
        }
        return res;
      } catch (err) {
        const cached = await cache.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const fallback = await cache.match('./index.html');
          if (fallback) return fallback;
        }
        return Response.error();
      }
    }

    const cached = await cache.match(req);
    const network = fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        cache.put(req, res.clone()).catch(() => {});
      }
      return res;
    });

    if (cached) {
      e.waitUntil(network.catch(() => {}));
      return cached;
    }

    try {
      return await network;
    } catch (err) {
      if (req.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      return Response.error();
    }
  })());
});
