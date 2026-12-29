// Service worker : permet à l'application de fonctionner hors connexion.
const CACHE = 'guitare-v1.8';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
// Sons enregistrés : cache à part, gardé d'une version à l'autre pour ne les télécharger qu'une fois
const SONS = 'guitare-sons-1';
const SON_FILES = [
  ...'E2 G2 As2 Cs3 E3 G3 As3 Cs4 E4 G4 As4 Cs5 D5'.split(' ').map(n => './sons/steel-' + n + '.mp3'),
  ...'E2 Gs2 B2 D3 Fs3 A3 Cs4 E4 Gs4 B4 Ds5 Fs5'.split(' ').map(n => './sons/nylon-' + n + '.mp3')];
const cacheSons = () => caches.open(SONS).then(c => Promise.all(SON_FILES.map(f => c.match(f).then(r => r || c.add(f)))));
self.addEventListener('install', e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(FILES)), cacheSons()])); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== SONS).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (/\/sons\/.*\.mp3$/.test(new URL(e.request.url).pathname)){   // sons : cache d'abord
    e.respondWith(caches.open(SONS).then(c => c.match(e.request).then(r => r || fetch(e.request).then(x => { if (x.status === 200) c.put(e.request, x.clone()); return x; }))));
    return;
  }
  // Réseau d'abord (pour recevoir les mises à jour), cache si hors connexion
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
