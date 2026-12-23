// Học khi mất mạng: có mạng thì luôn lấy bản mới, mất mạng thì dùng bản đã lưu.
const CACHE = 'ielts';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'logic.js', 'sync.js', 'data1.js', 'data2.js', 'exam.js', 'vocab0.js', 'vocab.js', 'vocab2.js', 'vocab3.js', 'vocab4.js', 'vocab5.js', 'vocab6.js', 'vocab7.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok) e.waitUntil(cache.put(e.request, res.clone()));
      return res;
    } catch (err) {
      const saved = await cache.match(e.request, { ignoreSearch: true });
      if (saved) return saved;
      throw err;
    }
  })());
});
