/* Offline support. The app shell is cached on install. Python (assets/py) is large,
   so it is cached only the first time a learner opens a code screen. Bump VERSION on every release. */
var VERSION = "ict-v27";
var SHELL = ["./", "index.html", "manifest.webmanifest", "assets/style.css", "assets/icon.svg", "assets/author.jpg", "assets/engine.js", "assets/labs.js", "assets/games.js", "assets/art.js",
  "assets/fonts/baloo-bn.woff2", "assets/fonts/baloo-lat.woff2", "assets/fonts/hind-400-bn.woff2", "assets/fonts/hind-400-lat.woff2", "assets/fonts/hind-600-bn.woff2", "assets/fonts/hind-600-lat.woff2",
  "assets/pyrun.js", "assets/pyworker.js", "data/ui.js", "data/course.js", "data/c6-1.js", "data/c6-2.js", "data/c6-3.js", "data/c6-4.js", "data/c6-5.js", "data/c6-6.js", "data/c7-1.js", "data/c7-2.js", "data/c7-3.js", "data/c7-4.js", "data/c7-5.js", "data/c7-6.js", "data/c8-1.js", "data/c8-2.js", "data/c8-3.js", "data/c8-4.js", "data/c8-5.js", "data/c8-6.js", "data/c910-1.js", "data/c910-2.js", "data/c910-3.js", "data/c910-4.js", "data/c910-5.js", "data/c910-6.js", "data/cd910-3.js", "data/cd910-6.js", "data/c1112-1.js", "data/c1112-2.js", "data/c1112-3.js", "data/c1112-4.js", "data/c1112-5.js", "data/c1112-6.js"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION && k !== "ict-py"; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Python files never change within a version of Pyodide: cache first, keep forever.
  if (url.pathname.indexOf("/assets/py/") >= 0) {
    e.respondWith(caches.open("ict-py").then(function (c) {
      return c.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.ok) c.put(req, res.clone()); return res; });
      });
    }));
    return;
  }
  // App shell: network first so updates arrive, cache when offline.
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || caches.match("index.html"); });
  }));
});
