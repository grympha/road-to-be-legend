/* Keeps the whole game on the device so it plays with no internet.
   After changing any file, raise V here and VER in js/update.js (the same number), and say what is new in NEWS. */
const V = 21, NAME = 'road-to-be-legend-', CACHE = NAME + V;
/* what the update popup says about this version: English, then Malay */
const NEWS = ['Quick weeks: pick what the band does and let quiet weeks roll by, and stop any time. The mamak, the hall and the other places look much nicer too.', 'Minggu laju: pilih apa band buat, biar minggu biasa berlalu, dan berhenti bila-bila masa. Mamak, dewan dan tempat lain pun lebih cantik.'];
/* versions before this one can't show the popup, so their pages are moved over without asking */
const POPUP = 14;
/* the 3D and sound files are big, so they are kept as they are first used. Raise this number when one of them changes */
const BIG = 'road-to-be-legend-3d-3';
const FILES = ['./', 'index.html','analytics.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'css/game.css',
  'js/data.js', 'js/story.js', 'js/more.js', 'js/engine.js', 'js/world.js', 'js/book.js', 'js/music.js', 'js/art.js', 'js/people.js', 'js/light.js', 'js/places.js', 'js/scenes.js', 'js/live.js', 'js/card.js', 'js/r3.js', 'js/s3.js', 'js/gig.js', 'js/extra.js', 'js/update.js', 'js/ui.js',
  'fonts/dela-gothic-one.woff2', 'fonts/gochi-hand.woff2', 'fonts/instrument-sans-500.woff2', 'fonts/instrument-sans-700.woff2',
  'boot.js','profile-store.js','game-config.js','cloud-api.js','firebase-config.js','cloud-wire.js','cloud-sync.js','cloud-status-model.js','game-adapter.js','cloud-view.js','cloud-ui.js','cloud.html','cloud-base.css','cloud-page.css','feedback.html','feedback.css','feedback.js','feedback-model.js','register-pwa.js','share-card.jpg'];
const old = names => names.filter(n => n.startsWith(NAME) && n !== CACHE && n !== BIG), silent = names => old(names).some(n => +n.slice(NAME.length) < POPUP);
let began = 0;
/* the number in the address and 'reload' skip every older copy on the way, so a new version is never mixed with the last one */
const fill = async () => { const got = await Promise.all(FILES.map(async f => { const r = await fetch(new Request(f + '?v=' + V, { cache: 'reload' })); if (!r.ok) throw new Error(f); return [f, r]; })), c = await caches.open(CACHE); await Promise.all(got.map(([f, r]) => c.put(f, r))); };
/* a page that can show the popup decides when to change over; until then this version waits */
self.addEventListener('install', e => { began = Date.now(); e.waitUntil(fill().then(() => caches.keys()).then(k => { if (silent(k)) return self.skipWaiting(); })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(async k => {
  const quiet = silent(k); await Promise.all(old(k).map(n => caches.delete(n))); await self.clients.claim(); if (!quiet) return;
  /* an older page just opened, or out of sight, is opened again with the new files. Careers are saved at every step. One in the middle of play is left alone */
  for (const w of await self.clients.matchAll({ type: 'window' })) if (/\/(index\.html)?$/.test(new URL(w.url).pathname) && (w.visibilityState === 'hidden' || Date.now() - began < 20000)) w.navigate(w.url).catch(() => { });
})));
self.addEventListener('message', e => { if (e.data?.ask === 'what') e.ports[0]?.postMessage({ v: V, news: NEWS }); if (e.data?.go) self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (/\/(3d|snd)\//.test(new URL(e.request.url).pathname)) { e.respondWith(caches.open(BIG).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()).catch(() => { }); return n; })))); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
