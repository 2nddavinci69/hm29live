// MemorixLive Secret Wallet — PIN-protected, encrypted in the browser (PBKDF2 -> AES-GCM-256).
// Nothing leaves the device. Metadata (title, category, file name) is encrypted too.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var T = function (k, r, v) { return window.I18N ? I18N.t(k, r, v) : r; };
  var enc = new TextEncoder(), dec = new TextDecoder();
  var DB = "hm29live-vault", ST = "items", ITER = 310000;
  var key = null, idleTimer = null;

  // ---- helpers
  function b64(buf) { var s = ""; new Uint8Array(buf).forEach(function (b) { s += String.fromCharCode(b); }); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function idb() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore(ST, { keyPath: "id" }); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function store(mode, fn) {
    return idb().then(function (db) {
      return new Promise(function (res, rej) {
        var t = db.transaction(ST, mode), s = t.objectStore(ST), q = fn(s);
        t.oncomplete = function () { res(q && q.result); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  function derive(pin, salt) {
    return crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]).then(function (km) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: ITER, hash: "SHA-256" }, km,
        { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    });
  }
  function encrypt(bytes) {
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, bytes).then(function (ct) { return { iv: iv, ct: ct }; });
  }
  function decrypt(o) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: o.iv }, key, o.ct); }

  // ---- screens
  function show(which) {
    ["setup", "unlock", "main"].forEach(function (id) { $(id).classList.toggle("hide", id !== which); });
  }
  function init() { show(localStorage.getItem("hm_salt") ? "unlock" : "setup"); }

  function armIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(lock, 3 * 60 * 1000);
  }
  function lock() { key = null; $("list").innerHTML = ""; $("pin").value = ""; init(); }

  // ---- setup / unlock
  $("doSetup").addEventListener("click", function () {
    var p1 = $("pin1").value, p2 = $("pin2").value, m = $("setupMsg");
    if (p1.length < 6) { m.textContent = T("va.short", "PIN kam az kam 6 digits ka ho."); m.className = "note err"; return; }
    if (p1 !== p2) { m.textContent = T("va.nomatch", "Dono PIN barabar nahi."); m.className = "note err"; return; }
    var salt = crypto.getRandomValues(new Uint8Array(16));
    derive(p1, salt).then(function (k) {
      key = k; return encrypt(enc.encode("HMLIVE-OK"));
    }).then(function (c) {
      localStorage.setItem("hm_salt", b64(salt));
      localStorage.setItem("hm_check", JSON.stringify({ iv: b64(c.iv), ct: b64(c.ct) }));
      $("pin1").value = $("pin2").value = "";
      enter();
    }).catch(function () { m.textContent = T("va.cantMake", "Wallet nahi ban saka."); m.className = "note err"; });
  });

  var fails = 0, blockedUntil = 0;
  function tryUnlock() {
    var m = $("unlockMsg"), now = Date.now();
    if (now < blockedUntil) { m.textContent = T("va.wait", "Thora intezar karein ({s}s).", { s: Math.ceil((blockedUntil - now) / 1000) }); m.className = "note err"; return; }
    var salt = unb64(localStorage.getItem("hm_salt")), chk = JSON.parse(localStorage.getItem("hm_check"));
    derive($("pin").value, salt).then(function (k) {
      key = k;
      return decrypt({ iv: unb64(chk.iv), ct: unb64(chk.ct) });
    }).then(function (pt) {
      if (dec.decode(pt) !== "HMLIVE-OK") throw new Error("bad");
      fails = 0; $("pin").value = ""; m.textContent = ""; enter();
    }).catch(function () {
      key = null; fails++;
      blockedUntil = Date.now() + Math.min(60, fails * fails) * 1000;
      m.textContent = T("va.wrong", "Ghalat PIN."); m.className = "note err";
    });
  }
  $("doUnlock").addEventListener("click", tryUnlock);
  $("pin").addEventListener("keydown", function (e) { if (e.key === "Enter") tryUnlock(); });

  $("reset").addEventListener("click", function (e) {
    e.preventDefault();
    if (!confirm(T("va.confirmReset", "Wallet ka SAARA data hamesha ke liye delete ho jayega. Pakka?"))) return;
    store("readwrite", function (s) { return s.clear(); }).then(function () {
      localStorage.removeItem("hm_salt"); localStorage.removeItem("hm_check"); init();
    });
  });

  function enter() { show("main"); armIdle(); render(); }

  // ---- items
  $("save").addEventListener("click", function () {
    var title = $("itTitle").value.trim(), note = $("itNote").value, f = $("itFile").files[0], m = $("saveMsg");
    if (!title || (!note && !f)) { m.textContent = T("va.need", "Naam aur note ya file zaroori hai."); m.className = "note err"; return; }
    armIdle();
    var metaBase = { title: title, cat: $("itCat").value, created: Date.now(), note: !f };
    var dataP = f ? f.arrayBuffer().then(function (b) { metaBase.name = f.name; metaBase.mime = f.type; metaBase.size = f.size; return b; })
                  : Promise.resolve(enc.encode(note));
    dataP.then(function (bytes) {
      return Promise.all([encrypt(enc.encode(JSON.stringify(metaBase))), encrypt(bytes)]);
    }).then(function (r) {
      var rec = { id: crypto.randomUUID(), meta: r[0], data: r[1] };
      return store("readwrite", function (s) { return s.put(rec); });
    }).then(function () {
      $("itTitle").value = ""; $("itNote").value = ""; $("itFile").value = "";
      m.textContent = T("va.saved", "Mehfooz ho gaya ✅"); m.className = "note ok"; render();
    }).catch(function () { m.textContent = T("va.savefail", "Save nahi ho saka."); m.className = "note err"; });
  });
  $("lockNow").addEventListener("click", lock);

  function render() {
    var box = $("list"); box.innerHTML = "";
    store("readonly", function (s) { return s.getAll(); }).then(function (rows) {
      rows = rows || [];
      if (!rows.length) { var p = document.createElement("p"); p.className = "note"; p.textContent = T("va.none", "Abhi kuch mehfooz nahi."); box.appendChild(p); return; }
      return Promise.all(rows.map(function (r) {
        return decrypt(r.meta).then(function (mb) { return { r: r, m: JSON.parse(dec.decode(mb)) }; });
      })).then(function (items) {
        items.sort(function (a, b) { return b.m.created - a.m.created; });
        items.forEach(function (it) { box.appendChild(row(it.r, it.m)); });
      });
    }).catch(function () { lock(); });
  }

  function mk(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function row(r, m) {
    var d = mk("div", "item"), t = mk("div", "t");
    t.appendChild(mk("div", null, (m.note ? "📝 " : "📎 ") + m.title));
    t.appendChild(mk("small", null, m.cat + " • " + new Date(m.created).toLocaleDateString()));
    d.appendChild(t);
    var open = mk("button", "btn sm", m.note ? T("va.read", "Parhein") : T("va.openf", "⬇ Kholein"));
    open.addEventListener("click", function () {
      armIdle();
      decrypt(r.data).then(function (bytes) {
        if (m.note) { $("dTitle").textContent = m.title; $("dBody").textContent = dec.decode(bytes); $("dlg").showModal(); }
        else {
          var url = URL.createObjectURL(new Blob([bytes], { type: m.mime || "application/octet-stream" }));
          var a = document.createElement("a"); a.href = url; a.download = m.name || m.title;
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        }
      });
    });
    var del = mk("button", "btn sm", "🗑");
    del.addEventListener("click", function () {
      if (!confirm(T("va.confirmDel", "Yeh cheez delete karein?"))) return;
      store("readwrite", function (s) { return s.delete(r.id); }).then(render);
    });
    d.appendChild(open); d.appendChild(del);
    return d;
  }

  $("dClose").addEventListener("click", function () { $("dlg").close(); $("dBody").textContent = ""; });
  document.addEventListener("visibilitychange", function () { if (document.hidden && key) lock(); });
  ["click", "keydown", "touchstart"].forEach(function (ev) { document.addEventListener(ev, function () { if (key) armIdle(); }, { passive: true }); });

  init();
})();
