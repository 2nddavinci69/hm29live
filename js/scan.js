// MemorixLive — scanner. Uses MindAR image tracking.
// scan.html            -> scans against clients/all.mind (every registered memory)
// scan.html?c=<id>     -> scans only that client's clients/<id>/target.mind
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var T = function (k, r) { return window.I18N ? I18N.t(k, r) : r; };
  var stage = $("stage"), startEl = $("start"), statusEl = $("status"), sheet = $("sheet"),
      reticle = $("reticle"), startMsg = $("startMsg");
  var params = new URLSearchParams(location.search);
  var list = [], mindSrc = "", opened = null, wake = null, running = false;

  function say(t, cls) { statusEl.textContent = t || ""; statusEl.className = cls || ""; }

  function resolveMind() {
    return Memory.loadManifest().then(function (clients) {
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

  function buildScene() {
    stage.innerHTML =
      '<a-scene mindar-image="imageTargetSrc: ' + mindSrc + '; autoStart: true; uiLoading: no; uiScanning: no; uiError: no;" ' +
      'color-space="sRGB" renderer="colorManagement: true, physicallyCorrectLights" vr-mode-ui="enabled: false" ' +
      'device-orientation-permission-ui="enabled: false"><a-camera position="0 0 0" look-controls="enabled: false"></a-camera>' +
      list.map(function (c, i) { return '<a-entity mindar-image-target="targetIndex: ' + i + '" id="t' + i + '"></a-entity>'; }).join("") +
      "</a-scene>";
    list.forEach(function (c, i) {
      var t = $("t" + i);
      t.addEventListener("targetFound", function () { found(c); });
    });
    var scene = stage.querySelector("a-scene");
    scene.addEventListener("arReady", function () { reticle.classList.add("on"); say(T("sc.aim", "Camera ko tasveer par rakhein…")); });
    scene.addEventListener("arError", function () { say(T("sc.camfail", "Camera shuru nahi ho saka. Permission check karein."), "err"); });
    running = true;
    setTimeout(function () {
      if (running && !reticle.classList.contains("on") && !opened) {
        say(T("sc.camslow", "Camera shuru nahi hua. Browser mein camera ki ijazat (Allow) dein aur page dobara kholein."), "err");
      }
    }, 20000);
  }

  function found(c) {
    if (opened === c.id) return;
    opened = c.id;
    if (navigator.vibrate) navigator.vibrate(60);
    reticle.classList.remove("on");
    var show = function () {
      say("");
      Memory.open(c, $("memory"), { autoplay: true });
      sheet.classList.add("open");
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
    var scene = stage.querySelector("a-scene");
    if (!scene) return;
    try { scene.systems["mindar-image-system"].stop(); } catch (e) {}
    try { scene.remove(); } catch (e) {}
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
    if (!running) { buildScene(); say(T("sc.running", "Camera chal raha hai…")); } else { reticle.classList.add("on"); say(T("sc.next", "Agli tasveer scan karein…")); }
  }

  $("startBtn").addEventListener("click", function () {
    if (!window.AFRAME || !window.MINDAR) {
      startMsg.textContent = T("sc.nolib", "Scanner ki libraries load nahi huin. Internet check karke page dobara kholein.");
      startMsg.className = "note err"; return;
    }
    startMsg.textContent = T("sc.prep", "Taiyari ho rahi hai…");
    resolveMind().then(function () {
      startEl.style.display = "none";
      buildScene();
      say(T("sc.starting", "Camera shuru ho raha hai…"));
    }).catch(function (e) { startMsg.textContent = e.message || T("sc.err", "Koi masla aa gaya."); startMsg.className = "note err"; });
  });
  $("stopCam").addEventListener("click", stopCamera);
  $("again").addEventListener("click", scanAgain);
})();
