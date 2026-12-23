
/* ሂሳቤ · Hisabe — the service worker that makes the app open without internet */
var CACHE = "hisabe-4-auto";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./maskable-512.png",
  "./apple-180.png",
];

/* the HTML itself is never served from the cache: the network always wins for it, so a new upload is live on the next open. The cache holds the icons and manifest only. */
var SHELL = [
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./maskable-512.png",
  "./apple-180.png",
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(function (c) {
        return c.addAll(
          SHELL.map(function (u) {
            return new Request(u, { cache: "reload" });
          })
        );
      })
      .then(function () {
        return self.skipWaiting();
      })
      .catch(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (k) {
              return k !== CACHE;
            })
            .map(function (k) {
              return caches.delete(k);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

/* the whole app is one HTML file: cache first, always works offline */
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  /* a page load: try the network first, keep a copy for offline */
  if (
    req.mode === "navigate" ||
    /\/index\.html$|\/$/.test(new URL(req.url).pathname)
  ) {
    e.respondWith(
      fetch(req)
        .then(function (res) {
          try {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) {
              c.put("./index.html", copy);
            });
          } catch (err) {}
          return res;
        })
        .catch(function () {
          return caches.match("./index.html");
        })
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req)
        .then(function (res) {
          try {
            var copy = res.clone();
            if (res.ok && new URL(req.url).origin === location.origin) {
              caches.open(CACHE).then(function (c) {
                c.put(req, copy);
              });
            }
          } catch (err) {}
          return res;
        })
        .catch(function () {
          /* offline and not cached: the app shell is the answer */
          return caches.match("./index.html");
        });
    })
  );
});
