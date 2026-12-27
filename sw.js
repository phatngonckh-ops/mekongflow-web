// Ưu tiên mạng, mất mạng thì dùng bản đã lưu
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((r) => {
    const copy = r.clone();
    caches.open("mf-v7-3d").then((c) => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
