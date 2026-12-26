/* Neurole service worker: keeps a copy of the game pages so they can still
 * open with no internet (they then show the offline loading screen).
 *
 * Network first: when online, everything comes fresh from the site exactly
 * as before, and the saved copy is only updated. The saved copy is used only
 * when the network fails. Google Sheets, ads and analytics are never touched.
 *
 * To force everyone onto a fresh cache, bump CACHE below.
 */
const CACHE = 'neurole-offline-v3';
const PRECACHE = [
  '/diagnosely-game.html',
  '/wrong.mp3', '/hint.mp3',
  '/synapse.html',
  '/neuroanatomy.html', '/neurole-questions.js',
  '/style.css',
  '/script.js',
  '/config.js',
  '/theme-init.js',
  '/offline-loader.js',
  '/loader-neuron-left.png',
  '/loader-neuron-right.png',
  '/loader-serotonin.png',
  '/loader-dopamine.png',
  '/loader-norepinephrine.png',
  '/loader-sparkle.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(PRECACHE.map(url => cache.add(url).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('neurole-offline-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if(!sameOrigin && !FONT_HOSTS.includes(url.hostname)) return;   // leave everything else alone
  if(sameOrigin && url.pathname === '/sw.js') return;

  event.respondWith(
    fetch(req)
      .then(res => {
        if(res && (res.ok || res.type === 'opaque')){
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then(hit => hit || caches.match(req, { ignoreSearch: true }))
          .then(hit => hit || Response.error())
      )
  );
});
