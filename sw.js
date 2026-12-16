/* AN TÂM CHẠM - Lưu sẵn trang trên máy để mở được cả khi mất mạng
   (chạm thẻ lúc không có 4G vẫn thấy số con cháu và gọi được). */
const CACHE = "antamcham-v5";
const FILES = ["./", "./index.html", "./styles.css", "./data.js", "./risk.js", "./app.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Ưu tiên lấy bản mới trên mạng; mất mạng thì dùng bản đã lưu (bỏ qua ?card=, ?mode= khi tìm)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("./index.html")))
  );
});
