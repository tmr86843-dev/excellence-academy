const CACHE_NAME = "excellence-academy-v30";
const APP_SHELL = [
  "./",
  "./index.html",
  "./experience.html",
  "./learning-path.html",
  "./login.html",
  "./student.html",
  "./excellence-center.html",
  "./lectures.html",
  "./exams.html",
  "./certificate.html",
  "./third-secondary.html",
  "./chemistry.html",
  "./prophets.html",
  "./style.css",
  "./firebase.js",
  "./game.js",
  "./input.js",
  "./render.js",
  "./academy-background(2).png",
  "./community.html",
  "./admin.html",
  "./games.html",
  "./library.html",
  "./manifest.webmanifest",
  "./academy-icon.svg",
  "./academy_welcome_clean.mp3"
];

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match("./index.html")))
  );
});
