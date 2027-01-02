/* Keeps the whole game on the device so it plays with no internet.
   After changing any file, raise the number so players get the new version. */
const CACHE = 'road-to-be-legend-13';
/* the 3D and sound files are big, so they are kept as they are first used. Raise this number when one of them changes */
const BIG = 'road-to-be-legend-3d-1';
const FILES = ['./', 'index.html','analytics.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'css/game.css',
  'js/data.js', 'js/story.js', 'js/more.js', 'js/engine.js', 'js/world.js', 'js/book.js', 'js/music.js', 'js/art.js', 'js/people.js', 'js/light.js', 'js/places.js', 'js/scenes.js', 'js/live.js', 'js/card.js', 'js/r3.js', 'js/s3.js', 'js/gig.js', 'js/extra.js', 'js/ui.js',
  'fonts/dela-gothic-one.woff2', 'fonts/gochi-hand.woff2', 'fonts/instrument-sans-500.woff2', 'fonts/instrument-sans-700.woff2',
  'boot.js','profile-store.js','game-config.js','cloud-api.js','firebase-config.js','cloud-wire.js','cloud-sync.js','cloud-status-model.js','game-adapter.js','cloud-view.js','cloud-ui.js','cloud.html','cloud-base.css','cloud-page.css','feedback.html','feedback.css','feedback.js','feedback-model.js','register-pwa.js','share-card.jpg'];
/* 'reload' skips the browser's own copies, so a new version is never mixed with files from the last one */
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('road-to-be-legend-') && n !== CACHE && n !== BIG).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (/\/(3d|snd)\//.test(new URL(e.request.url).pathname)) { e.respondWith(caches.open(BIG).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()).catch(() => { }); return n; })))); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
