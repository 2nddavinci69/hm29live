// HM29Live — "Offline save": yaad (mind file, video, documents) phone mein mehfooz karna.
// offline.html isay istemal karta hai; sw.js mehfooz ki hui files bina internet ke deta hai.
window.Offline = (function () {
  var CACHE = "hm29-offline-v1", KEY = "hm_off_";

  function urlsOf(c) {
    var u = [c.mind, c.target, c.poster];
    if (c.mode !== "docs") [].concat(c.videos || c.video || []).forEach(function (v) { u.push(typeof v === "string" ? v : v.url); });
    if (c.mode !== "video") (c.files || []).forEach(function (f) { u.push(f.url); });
    return u.filter(Boolean);
  }
  function isExternal(u) { return /^https?:\/\//i.test(u) && u.indexOf(location.origin) !== 0; }

  function isSaved(c) { try { return !!localStorage.getItem(KEY + c.id); } catch (e) { return false; } }

  function usage() {
    if (navigator.storage && navigator.storage.estimate) return navigator.storage.estimate();
    return Promise.resolve(null);
  }

  function save(c, onProgress) {
    if (!("caches" in window)) return Promise.reject(new Error("Yeh browser offline save nahi kar sakta"));
    var all = urlsOf(c), external = 0, local = [];
    all.forEach(function (u) { if (isExternal(u)) external++; else if (local.indexOf(u) < 0) local.push(u); });
    ["clients/index.json", "clients/all.mind"].forEach(function (u) { if (local.indexOf(u) < 0) local.push(u); });
    var bytes = 0, n = 0;
    return caches.open(CACHE).then(function (cache) {
      return local.reduce(function (p, u) {
        return p.then(function () {
          return fetch(u, { cache: "no-store" }).then(function (r) {
            if (!r.ok) {
              // all.mind sirf shared scan ke liye hai; agar nahi hai to koi baat nahi
              if (u === "clients/all.mind") return;
              throw new Error(u + " nahi mili");
            }
            return r.clone().blob().then(function (b) { bytes += b.size; return cache.put(u, r); });
          }).then(function () { n++; if (onProgress) onProgress(n, local.length); });
        });
      }, Promise.resolve());
    }).then(function () {
      try { localStorage.setItem(KEY + c.id, String(Date.now())); } catch (e) {}
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
      return { bytes: bytes, external: external };
    });
  }

  function remove(c) {
    return caches.open(CACHE).then(function (cache) {
      return Promise.all(urlsOf(c).filter(function (u) { return !isExternal(u); }).map(function (u) { return cache.delete(u); }));
    }).then(function () { try { localStorage.removeItem(KEY + c.id); } catch (e) {} });
  }

  return { isSaved: isSaved, usage: usage, save: save, remove: remove };
})();
