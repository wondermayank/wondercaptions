/* ThunderStudy Captions service worker.
   - App files: cached so repeat visits open instantly and the app opens offline.
   - Pages: network first, so a new deploy shows up on the next visit.
   - Fonts and the AI library (CDN): cached after first use.
   - AI model files are NOT handled here. The app stores those itself (see js/worker.js).
   Bump VERSION when you want every visitor to refresh the app files. */
const VERSION = 'ts-captions-v1';
const SHELL = [
  './', 'index.html', 'faq.html', '404.html', 'shell.css', 'styles.css', 'manifest.webmanifest',
  'js/shell.js', 'js/app.js', 'js/engine.js', 'js/align.js', 'js/worker.js', 'js/languages.js',
  'js/transcript.js', 'js/fontloader.js', 'js/font-catalog.js',
  'assets/favicon.svg', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
];
const CDN = ['fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ts-captions-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return (await cache.match(req)) || (await cache.match(new URL(req.url).pathname.endsWith('/') ? './' : 'index.html')) || Response.error();
  }
}
async function staleWhileRevalidate(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  const fresh = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await fresh) || Response.error();
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.endsWith('/sw.js')) return;
    e.respondWith(req.mode === 'navigate' ? networkFirst(req) : staleWhileRevalidate(req));
  } else if (CDN.includes(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req));
  } // everything else (model files from Hugging Face, etc.) goes straight to the network
});
