// MemorixLive service worker — website aur mehfooz ki hui yaadein bina internet ke chalane ke liye.
var V = "hm29-v1", OFF = "hm29-offline-v1";
var SHELL = ["./", "index.html", "scan.html", "m.html", "vault.html", "offline.html", "css/style.css", "js/config.js", "js/i18n.js", "js/license.js", "js/main.js",
  "js/memory.js", "js/scan.js", "js/pwa.js", "js/offline.js", "js/vault.js", "logo.svg", "logo-full.png", "lib-aframe.js", "lib-mindar-image-aframe.js",
  "manifest.json", "icon-192.png", "clients/index.json"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V && k !== OFF; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function ranged(req, res) {
  var h = req.headers.get("range");
  if (!h || !res || res.status !== 200) return Promise.resolve(res);
  var m = /bytes=(\d*)-(\d*)/.exec(h);
  if (!m) return Promise.resolve(res);
  return res.arrayBuffer().then(function (buf) {
    var len = buf.byteLength, start = m[1] === "" ? Math.max(0, len - +m[2]) : +m[1];
    var end = m[1] === "" || m[2] === "" ? len - 1 : Math.min(+m[2], len - 1);
    return new Response(buf.slice(start, end + 1), { status: 206, statusText: "Partial Content", headers: {
      "Content-Type": res.headers.get("Content-Type") || "video/mp4",
      "Content-Range": "bytes " + start + "-" + end + "/" + len,
      "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
  });
}

function netFirst(req) {
  return new Promise(function (resolve) {
    var done = false;
    var fallback = function () {
      return caches.match(req, { ignoreSearch: true }).then(function (c) { return c ? ranged(req, c) : null; });
    };
    var t = setTimeout(function () {
      fallback().then(function (c) { if (c && !done) { done = true; resolve(c); } });
    }, 4000);
    fetch(req).then(function (r) {
      clearTimeout(t);
      if (!r || (!r.ok && r.type !== "opaque")) {
        return fallback().then(function (c) { if (!done) { done = true; resolve(c || r); } });
      }
      var copy = r.clone();
      if (req.method === "GET" && !req.headers.get("range") && r.status === 200 || r.type === "opaque") {
        caches.open(V).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      if (!done) { done = true; resolve(r); }
    }).catch(function () {
      clearTimeout(t);
      fallback().then(function (c) { if (!done) { done = true; resolve(c || Response.error()); } });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(caches.open(OFF).then(function (oc) {
    return oc.match(req, { ignoreSearch: true });
  }).then(function (hit) {
    if (hit) return ranged(req, hit);
    return netFirst(req);
  }));
});
