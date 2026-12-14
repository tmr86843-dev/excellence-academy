const CACHE_NAME = "excellence-academy-v31";
const APP_SHELL = [
  "./", "./index.html", "./experience.html", "./learning-path.html",
  "./login.html", "./student.html", "./excellence-center.html",
  "./lectures.html", "./exams.html", "./certificate.html",
  "./third-secondary.html", "./chemistry.html", "./prophets.html",
  "./community.html", "./admin.html", "./games.html", "./library.html",
  "./style.css", "./firebase.js", "./game.js", "./input.js", "./render.js",
  "./script.js", "./manifest.webmanifest", "./academy-icon.svg",
  "./academy-background(2).png", "./academy_welcome_clean.mp3"
];
const CACHEABLE_CDN = ["www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("excellence-academy-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const trustedCDN = CACHEABLE_CDN.includes(url.hostname);
  if (!sameOrigin && !trustedCDN) return;

  if (request.mode === "navigate" && sameOrigin) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response?.ok) await (await caches.open(CACHE_NAME)).put(request, response.clone());
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match(url.pathname)) || (await caches.match("./index.html"));
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) {
      fetch(request).then(async response => {
        if (response?.ok && (sameOrigin ? response.type === "basic" : response.type === "cors"))
          await (await caches.open(CACHE_NAME)).put(request, response.clone());
      }).catch(() => {});
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response?.ok && (sameOrigin ? response.type === "basic" : response.type === "cors"))
        await (await caches.open(CACHE_NAME)).put(request, response.clone());
      return response;
    } catch {
      if (sameOrigin && request.destination === "document") {
        const fallback = await caches.match("./index.html");
        if (fallback) return fallback;
      }
      return new Response("أنت غير متصل بالإنترنت. افتح الصفحة مرة واحدة أثناء الاتصال لتحميلها.", {
        status: 503, statusText: "Offline", headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
