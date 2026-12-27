const CACHE = 'solpro-v15';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'favicon.ico',
  'icons/icon-32.png',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'cards/BACK.jpg',
  'cards/10C.jpg',
  'cards/10D.jpg',
  'cards/10H.jpg',
  'cards/10S.jpg',
  'cards/2C.jpg',
  'cards/2D.jpg',
  'cards/2H.jpg',
  'cards/2S.jpg',
  'cards/3C.jpg',
  'cards/3D.jpg',
  'cards/3H.jpg',
  'cards/3S.jpg',
  'cards/4C.jpg',
  'cards/4D.jpg',
  'cards/4H.jpg',
  'cards/4S.jpg',
  'cards/5C.jpg',
  'cards/5D.jpg',
  'cards/5H.jpg',
  'cards/5S.jpg',
  'cards/6C.jpg',
  'cards/6D.jpg',
  'cards/6H.jpg',
  'cards/6S.jpg',
  'cards/7C.jpg',
  'cards/7D.jpg',
  'cards/7H.jpg',
  'cards/7S.jpg',
  'cards/8C.jpg',
  'cards/8D.jpg',
  'cards/8H.jpg',
  'cards/8S.jpg',
  'cards/9C.jpg',
  'cards/9D.jpg',
  'cards/9H.jpg',
  'cards/9S.jpg',
  'cards/AC.jpg',
  'cards/AD.jpg',
  'cards/AH.jpg',
  'cards/AS.jpg',
  'cards/JC.jpg',
  'cards/JD.jpg',
  'cards/JH.jpg',
  'cards/JOKER_B.jpg',
  'cards/JOKER_R.jpg',
  'cards/JS.jpg',
  'cards/KC.jpg',
  'cards/KD.jpg',
  'cards/KH.jpg',
  'cards/KS.jpg',
  'cards/QC.jpg',
  'cards/QD.jpg',
  'cards/QH.jpg',
  'cards/QS.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const path = new URL(e.request.url).pathname;
  const fresh = e.request.mode === 'navigate' || path.endsWith('/') || path.endsWith('.html') ||
                path.endsWith('.js') || path.endsWith('.webmanifest');
  if (fresh) {
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  })));
});
