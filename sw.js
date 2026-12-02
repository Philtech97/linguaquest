// Service Worker: macht die App offline nutzbar.
// Strategie: zuerst aus dem Netz laden (damit Updates sofort ankommen),
// ohne Internet die zuletzt gespeicherte Version aus dem Cache nehmen.
const CACHE = 'linguaquest-v11';

const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'version.json', 'css/style.css',
  'js/data/words-a1.js', 'js/data/words-a1-2.js', 'js/data/words-a1-3.js', 'js/data/words-a1-4.js', 'js/data/words-a2.js', 'js/data/words-a2-2.js', 'js/data/words-a2-3.js', 'js/data/words-a2-4.js', 'js/data/words-a2-5.js', 'js/data/words-b1.js', 'js/data/words-b1-2.js', 'js/data/words-b1-3.js', 'js/data/words-b1-4.js', 'js/data/words-b1-5.js', 'js/data/words-b1-6.js', 'js/data/words-b1-7.js', 'js/data/words-b1-8.js', 'js/data/words-b2.js', 'js/data/words-b2-2.js', 'js/data/words-b2-3.js', 'js/data/words-b2-4.js', 'js/data/words-b2-5.js', 'js/data/words-b2-6.js', 'js/data/words-b2-7.js', 'js/data/words-b2-8.js', 'js/data/words-b2-9.js', 'js/data/words-b2-10.js', 'js/data/words-b2-11.js',
  'js/data/verbs-it.js', 'js/data/verbs-en.js', 'js/data/texts-en.js', 'js/data/texts-it.js', 'js/data/texts-en-2.js', 'js/data/texts-it-2.js', 'js/data/grammar-en.js', 'js/data/grammar-it.js',
  'js/storage.js', 'js/srs.js', 'js/speech.js', 'js/game.js', 'js/trainer.js',
  'js/conjugate.js', 'js/conjugation.js', 'js/grammar.js', 'js/placement.js', 'js/texts.js', 'js/build.js', 'js/path.js', 'js/app.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // cache: 'no-cache' = beim Server nachfragen, ob es eine neuere Datei gibt (statt bis zu 10 Min. alte zu nehmen)
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
