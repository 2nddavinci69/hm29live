// HM29Live — scanner. Uses MindAR image tracking.
// scan.html            -> scans against clients/all.mind (every registered memory)
// scan.html?c=<id>     -> scans only that client's clients/<id>/target.mind
(function () {
  var $ = function (id) { return document.getElementById(id); };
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
        if (!c) throw new Error("Yeh yaad nahi mili (" + cid + ").");
        list = [c]; mindSrc = c.mind;
      } else {
        list = clients.filter(function (x) { return x.inAll !== false; });
        mindSrc = "clients/all.mind";
        if (!list.length) throw new Error("Abhi koi yaad register nahi hui. Admin se pehli yaad add karein.");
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
    scene.addEventListener("arReady", function () { reticle.classList.add("on"); say("Camera ko tasveer par rakhein…"); });
    scene.addEventListener("arError", function () { say("Camera shuru nahi ho saka. Permission check karein.", "err"); });
    running = true;
    setTimeout(function () {
      if (running && !reticle.classList.contains("on") && !opened) {
        say("Camera shuru nahi hua. Browser mein camera ki ijazat (Allow) dein aur page dobara kholein.", "err");
      }
    }, 20000);
  }

  function found(c) {
    if (opened === c.id) return;
    opened = c.id;
    if (navigator.vibrate) navigator.vibrate(60);
    say("");
    reticle.classList.remove("on");
    var vd = Memory.open(c, $("memory"), { autoplay: true });
    sheet.classList.add("open");
    // Camera aur awaaz aksar mobile par aapas mein takrate hain: video shuru hote hi camera band kar dete hain.
    // (Camera chalaye rakhna ho to link ke aakhir mein ?keep=1 lagayen.)
    if (vd && !params.get("keep")) {
      var once = function () {
        vd.removeEventListener("playing", once);
        setTimeout(stopCamera, 1200);
      };
      vd.addEventListener("playing", once);
    }
    if ("wakeLock" in navigator) navigator.wakeLock.request("screen").then(function (w) { wake = w; }).catch(function () {});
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
    say("Camera band hai. Video chal rahi hai.", "ok");
  }

  function scanAgain() {
    sheet.classList.remove("open");
    var v = document.querySelector("#memory video"); if (v) v.pause();
    opened = null;
    if (!running) { buildScene(); say("Camera chal raha hai…"); } else { reticle.classList.add("on"); say("Agli tasveer scan karein…"); }
  }

  $("startBtn").addEventListener("click", function () {
    if (!window.AFRAME || !window.MINDAR) {
      startMsg.textContent = "Scanner ki libraries load nahi huin. Internet check karke page dobara kholein.";
      startMsg.className = "note err"; return;
    }
    startMsg.textContent = "Taiyari ho rahi hai…";
    resolveMind().then(function () {
      startEl.style.display = "none";
      buildScene();
      say("Camera shuru ho raha hai…");
    }).catch(function (e) { startMsg.textContent = e.message || "Koi masla aa gaya."; startMsg.className = "note err"; });
  });
  $("stopCam").addEventListener("click", stopCamera);
  $("again").addEventListener("click", scanAgain);
})();
