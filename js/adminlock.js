// MemorixLive Admin — 4 digit PIN lock. PIN isi phone/browser mein (hash ki shakal mein) mehfooz hota hai.
(function () {
  var enc = new TextEncoder(), ITER = 200000;
  var body = document.body, box = document.getElementById("alock");
  function $(id) { return document.getElementById(id); }
  function b64(buf) { var s = ""; new Uint8Array(buf).forEach(function (b) { s += String.fromCharCode(b); }); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function hash(pin, salt) {
    return crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]).then(function (k) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt, iterations: ITER, hash: "SHA-256" }, k, 256);
    }).then(b64);
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function unlock() {
    try { sessionStorage.setItem("hm_admin_ok", "1"); } catch (e) {}
    body.classList.remove("locked"); box.style.display = "none";
  }
  var msg = $("alMsg"), pin = $("alPin"), pin2 = $("alPin2"), title = $("alTitle"), btn = $("alBtn"), note = $("alNote");
  var salt = get("hm_admin_salt"), ref = get("hm_admin_hash"), setup = !(salt && ref);
  try { if (!setup && sessionStorage.getItem("hm_admin_ok") === "1") { unlock(); return; } } catch (e) {}
  if (!window.crypto || !crypto.subtle) { msg.textContent = "Yeh browser PIN lock support nahi karta (https zaroori hai)."; return; }
  if (setup) {
    title.textContent = "Admin PIN banayein";
    note.textContent = "Pehli dafa: apna 4 digit PIN chunein. Yeh sirf isi phone/browser mein mehfooz hoga.";
    pin2.style.display = "block";
  } else { title.textContent = "Admin PIN darj karein"; pin2.style.display = "none"; }
  var fails = 0, until = 0;
  function go() {
    var p = pin.value.trim(), now = Date.now();
    if (now < until) { msg.textContent = "Thora intezar karein (" + Math.ceil((until - now) / 1000) + " second)."; return; }
    if (!/^\d{4}$/.test(p)) { msg.textContent = "PIN 4 digits (sirf number) ka ho."; return; }
    if (setup) {
      if (p !== pin2.value.trim()) { msg.textContent = "Dono PIN barabar nahi."; return; }
      var s = crypto.getRandomValues(new Uint8Array(16));
      hash(p, s).then(function (h) { set("hm_admin_salt", b64(s)); set("hm_admin_hash", h); unlock(); });
    } else {
      hash(p, unb64(salt)).then(function (h) {
        if (h === ref) { unlock(); return; }
        fails++; until = Date.now() + Math.min(60, fails * fails * 2) * 1000;
        msg.textContent = "Ghalat PIN."; pin.value = "";
      });
    }
  }
  btn.addEventListener("click", go);
  [pin, pin2].forEach(function (e) { e.addEventListener("keydown", function (ev) { if (ev.key === "Enter") go(); }); });
  pin.focus();
})();
