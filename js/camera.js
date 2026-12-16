// MemorixLive — sirf-camera scanner (camera.html).
// Camera khud shuru hota hai aur do kaam karta hai:
//   1) tasveer pehchanta hai (MindAR)         -> us yaad ka video/documents khul jate hain
//   2) QR code parhta hai (jsQR)              -> us yaad ka video/documents seedha khul jate hain
// camera.html            -> saari registered yaadon par scan (clients/all.mind)
// camera.html?c=<id>     -> sirf us client ki tasveer par scan (clients/<id>/target.mind)
// QR mein yeh sab chalte hain: m.html?id=<id>, scan.html?c=<id>, camera.html?c=<id>, ya sirf <id>.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var T = function (k, r) { return window.I18N ? I18N.t(k, r) : r; };
  var stage = $("stage"), statusEl = $("status"), sheet = $("sheet"), soundBtn = $("sound"), reticle = $("reticle");
  var params = new URLSearchParams(location.search);
  var list = [], all = [], mindSrc = "", opened = null, wake = null, running = false, qrTimer = null;
  var canvas = document.createElement("canvas");
  var ctx = canvas.getContext("2d", { willReadFrequently: true }) || canvas.getContext("2d");

  function say(t, cls) { statusEl.textContent = t || ""; statusEl.className = cls || ""; }
  function lang() { return window.I18N && I18N.lang ? I18N.lang() : "roman"; }

  function resolveMind() {
    return Memory.loadManifest().then(function (clients) {
      all = clients;
      var cid = params.get("c");
      if (cid) {
        var c = clients.filter(function (x) { return x.id === cid; })[0];
        if (!c) throw new Error(T("sc.nomem", "Yeh yaad nahi mili") + " (" + cid + ").");
        list = [c]; mindSrc = c.mind;
      } else {
        list = clients.filter(function (x) { return x.inAll !== false; });
        mindSrc = "clients/all.mind";
        if (!list.length) throw new Error(T("sc.none", "Abhi koi yaad register nahi hui. Admin se pehli yaad add karein."));
      }
    });
  }

  function currentScene() { return stage.querySelector("a-scene"); }

  function buildScene() {
    stage.innerHTML =
      '<a-scene mindar-image="imageTargetSrc: ' + mindSrc + '; autoStart: true; uiLoading: no; uiScanning: no; uiError: no;" ' +
      'color-space="sRGB" renderer="colorManagement: true, physicallyCorrectLights" vr-mode-ui="enabled: false" ' +
      'device-orientation-permission-ui="enabled: false"><a-camera position="0 0 0" look-controls="enabled: false"></a-camera>' +
      list.map(function (c, i) { return '<a-entity mindar-image-target="targetIndex: ' + i + '" id="t' + i + '"></a-entity>'; }).join("") +
      "</a-scene>";
    list.forEach(function (c, i) {
      $("t" + i).addEventListener("targetFound", function () { found(c); });
    });
    var scene = currentScene();
    scene.addEventListener("arReady", function () { say(""); reticle.classList.add("on"); startQr(); });
    scene.addEventListener("arError", function () { say(T("sc.camfail", "Camera shuru nahi ho saka. Permission check karein."), "err"); });
    running = true;
    setTimeout(function () {
      if (running && !qrTimer && !opened) {
        say(T("sc.camslow", "Camera shuru nahi hua. Browser mein camera ki ijazat (Allow) dein aur page dobara kholein."), "err");
      }
    }, 20000);
  }

  // ---------- QR code
  function cameraVideo() {
    var scene = currentScene(), sys = scene && scene.systems && scene.systems["mindar-image-system"];
    return (sys && sys.video) || document.querySelector("body > video");
  }

  function startQr() {
    if (qrTimer || !window.jsQR) return;
    qrTimer = setInterval(readQr, 280);
  }
  function stopQr() { if (qrTimer) { clearInterval(qrTimer); qrTimer = null; } }

  function readQr() {
    if (!running || opened) return;
    var v = cameraVideo();
    if (!v || v.readyState < 2 || !v.videoWidth) return;
    var w = Math.min(560, v.videoWidth), h = Math.round(v.videoHeight * w / v.videoWidth);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    try {
      ctx.drawImage(v, 0, 0, w, h);
      var img = ctx.getImageData(0, 0, w, h);
      var code = window.jsQR(img.data, w, h, { inversionAttempts: "dontInvert" });
      if (code && code.data) fromQr(code.data);
    } catch (e) {}
  }

  function idFromQr(text) {
    text = String(text).trim();
    var hit = all.filter(function (x) { return x.id === text; })[0];
    if (hit) return hit.id;
    try {
      var u = new URL(text, location.href);
      return u.searchParams.get("id") || u.searchParams.get("c") || null;
    } catch (e) { return null; }
  }

  function fromQr(text) {
    var id = idFromQr(text);
    if (!id) return;
    var c = all.filter(function (x) { return x.id === id; })[0];
    if (c) found(c);
  }

  // ---------- nateeja
  // camera.html?tv=<code> : phone sirf scanner hai, video TV/LED par chalti hai
  var tvCode = window.MXRelay ? MXRelay.cleanCode(params.get("tv")) : "";

  function foundForTv(c) {
    if (opened === c.id) return;
    opened = c.id;
    if (navigator.vibrate) navigator.vibrate(60);
    say(T("tv.sending", "TV par bhej rahe hain…") + " " + (c.title || ""), "ok");
    MXRelay.send(tvCode, c.id).then(function () {
      say(T("tv.sent", "TV par chal rahi hai ✓") + " " + (c.title || ""), "ok");
    }).catch(function () {
      say(T("tv.fail", "TV tak nahi pahunch saka. Internet check karein aur TV ka QR dobara scan karein."), "err");
    });
    // 6 second baad dobara scan ke liye tayar (camera chalta rehta hai)
    setTimeout(function () { opened = null; if (running && !qrTimer) startQr(); }, 6000);
  }

  function found(c) {
    if (tvCode) return foundForTv(c);
    if (opened === c.id) return;
    opened = c.id;
    stopQr();
    reticle.classList.remove("on");
    if (navigator.vibrate) navigator.vibrate(60);
    var show = function () {
      say("");
      var vid = Memory.open(c, $("memory"), { autoplay: true });
      sheet.classList.add("open");
      soundBtn.hidden = true;
      if (vid) setTimeout(function () {
        if (vid.muted || vid.paused) {
          soundBtn.textContent = { ur: "🔊 آواز چالو کریں", en: "🔊 Turn sound on" }[lang()] || "🔊 Awaz chalu karein";
          soundBtn.hidden = false;
          soundBtn.onclick = function () { vid.muted = false; vid.play().catch(function () {}); soundBtn.hidden = true; };
        }
      }, 700);
      if ("wakeLock" in navigator) navigator.wakeLock.request("screen").then(function (w) { wake = w; }).catch(function () {});
    };
    if (params.get("keep")) { show(); return; }
    // Pehle camera band (phone halka ho jata hai), phir video shuru: is se video ruk ruk kar nahi chalti.
    say(T("sc.found", "Mil gayi! Video tayar ho rahi hai…"), "ok");
    setTimeout(function () {
      stopCamera();
      setTimeout(show, 500);
    }, 50);
  }

  function stopCamera() {
    stopQr();
    var scene = currentScene();
    if (scene) {
      try { scene.systems["mindar-image-system"].stop(); } catch (e) {}
      try { scene.remove(); } catch (e) {}
    }
    stage.innerHTML = "";
    document.querySelectorAll("body > video").forEach(function (v) {
      if (v.srcObject) { v.srcObject.getTracks().forEach(function (t) { t.stop(); }); v.remove(); }
    });
    running = false;
    reticle.classList.remove("on");
  }

  function scanAgain() {
    sheet.classList.remove("open");
    var v = document.querySelector("#memory video"); if (v) v.pause();
    opened = null;
    if (!running) { buildScene(); say(T("sc.starting", "Camera shuru ho raha hai…")); }
    else { say(""); reticle.classList.add("on"); startQr(); }
  }

  $("stopCam").addEventListener("click", stopCamera);
  $("again").addEventListener("click", scanAgain);

  // ---------- phone ki screen par icon lagana (sirf scan ke baad wale panel mein dikhta hai)
  var installBtn = $("install"), iosTip = $("iosTip"), deferred = null;
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  function tx(m) { return m[lang()] || m.roman; }
  installBtn.textContent = tx({
    roman: "📲 Is scanner ko phone par lagayein",
    ur: "📲 اس اسکینر کو فون پر لگائیں",
    en: "📲 Add this scanner to your phone"
  });
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();          // camera screen par browser ka apna popup na aaye
    deferred = e;
    if (!standalone) installBtn.hidden = false;
  });
  installBtn.addEventListener("click", function () {
    if (!deferred) return;
    var p = deferred; deferred = null; installBtn.hidden = true;
    try { p.prompt(); } catch (e) {}
  });
  window.addEventListener("appinstalled", function () { installBtn.hidden = true; });
  if (!standalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
    iosTip.textContent = tx({
      roman: "iPhone: Share ▸ \"Add to Home Screen\" dabayein. Phir icon se seedha camera khulega.",
      ur: "آئی فون: شیئر ▸ \"Add to Home Screen\" دبائیں۔ پھر آئیکن سے سیدھا کیمرا کھلے گا۔",
      en: "iPhone: tap Share ▸ \"Add to Home Screen\". The icon will then open the camera directly."
    });
    iosTip.hidden = false;
  }

  // ---------- khud shuru
  function start() {
    if (!window.AFRAME || !window.MINDAR) {
      say(T("sc.nolib", "Scanner ki libraries load nahi huin. Internet check karke page dobara kholein."), "err");
      return;
    }
    resolveMind().then(buildScene).catch(function (e) {
      say(e.message || T("sc.err", "Koi masla aa gaya."), "err");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
