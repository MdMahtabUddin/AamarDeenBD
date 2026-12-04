const CACHE_NAME = "amardeen-v2";
const OFFLINE_FALLBACKS = ["/prayer-times", "/quran", "/dua", "/dhikr", "/qibla", "/zakat-calculator"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_FALLBACKS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Always use Network-First for pages, APIs, and dynamic assets so new updates show immediately
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok && !url.pathname.startsWith("/api/")) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
