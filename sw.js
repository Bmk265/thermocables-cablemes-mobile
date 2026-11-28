const CACHE_NAME = "cablemes-mobile-v1-4";
const ASSETS = ["./", "./index.html", "./manifest.json", "./assets/thermocables_logo.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
