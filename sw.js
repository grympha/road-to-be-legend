/* Keeps the whole game on the device so it plays with no internet.
   After changing any file, raise the number so players get the new version. */
const CACHE = 'road-to-be-legend-11';
const FILES = ['./', 'index.html','analytics.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'css/game.css',
  'js/data.js', 'js/story.js', 'js/more.js', 'js/engine.js', 'js/world.js', 'js/book.js', 'js/music.js', 'js/art.js', 'js/people.js', 'js/light.js', 'js/places.js', 'js/scenes.js', 'js/live.js', 'js/card.js', 'js/gig.js', 'js/extra.js', 'js/ui.js',
  'fonts/dela-gothic-one.woff2', 'fonts/gochi-hand.woff2', 'fonts/instrument-sans-500.woff2', 'fonts/instrument-sans-700.woff2',
  'boot.js','profile-store.js','game-config.js','cloud-api.js','firebase-config.js','cloud-wire.js','cloud-sync.js','cloud-status-model.js','game-adapter.js','cloud-view.js','cloud-ui.js','cloud.html','cloud-base.css','cloud-page.css','feedback.html','feedback.css','feedback.js','feedback-model.js','register-pwa.js','share-card.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('road-to-be-legend-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
