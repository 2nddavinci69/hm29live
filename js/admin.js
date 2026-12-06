// MemorixLive admin — runs fully in the browser. Output is a ZIP to be merged into the GitHub repo.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var msg = $("msg"), bar = $("bar");

  function say(t, cls) { msg.textContent = t; msg.className = "note " + (cls || ""); }
  function slug(s) { return (s || "").toLowerCase().replace(/[^a-z0-9-_]+/g, "-").replace(/^-+|-+$/g, ""); }
  function safeName(n) { return n.replace(/[^\w.\-]+/g, "_"); }

  function loadImg(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { rej(new Error("Tasveer load nahi hui: " + src)); };
      im.src = src;
    });
  }
  function fileImg(file) {
    var url = URL.createObjectURL(file);
    return loadImg(url);
  }

  function compile(images) {
    var comp = new window.MINDAR.IMAGE.Compiler();
    bar.style.display = "block";
    return comp.compileImageTargets(images, function (p) { bar.value = Math.round(p); })
      .then(function () { return comp.exportData(); });
  }

  function getManifest() {
    return fetch("clients/index.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : { clients: [] }; })
      .catch(function () { return { clients: [] }; });
  }

  $("build").addEventListener("click", function () {
    var id = slug($("id").value), title = $("title").value.trim(), tf = $("target").files[0];
    if (!id || !title || !tf) { say("Client ID, title aur scan wali tasveer zaroori hain.", "err"); return; }
    var mode = $("mode").value;
    var vfiles = Array.prototype.slice.call($("videos").files);
    var vurl = $("videoUrl").value.trim();
    var extras = Array.prototype.slice.call($("extras").files);
    if (mode === "docs") { vfiles = []; vurl = ""; }   // sirf documents: video shamil nahi hogi
    if (mode === "video") { extras = []; }              // sirf video: documents shamil nahi honge
    if (mode !== "docs" && !vfiles.length && !vurl) { say("Is option ke liye kam az kam aik video file ya video link dein.", "err"); return; }
    if (mode !== "video" && !extras.length) { say("Is option ke liye kam az kam aik PDF / photo / document chunein.", "err"); return; }
    var all = $("rebuildAll").checked;
    $("build").disabled = true;
    say("Tasveer scan ke liye tayar ki ja rahi hai… (thora waqt lag sakta hai)");

    var manifest, newEntry, ext = (tf.name.split(".").pop() || "jpg").toLowerCase();
    // Sab files seedhi clients folder mein, naam ke shuru mein client id (GitHub par folder ka jhanjhat nahi)
    var dir = "clients/", pre = id + "-";
    var zip = new JSZip();

    getManifest().then(function (m) {
      manifest = m;
      zip.file(dir + pre + "target." + ext, tf);
      var videos = [];
      vfiles.forEach(function (f) { var n = pre + safeName(f.name); zip.file(dir + n, f); videos.push({ name: f.name, url: dir + n }); });
      if (vurl) videos.push({ name: "Video", url: vurl });
      var files = extras.map(function (f) { var n = pre + safeName(f.name); zip.file(dir + n, f); return { name: f.name, url: dir + n }; });
      newEntry = { id: id, title: title, type: $("type").value, note: $("note").value.trim() || undefined,
                   target: dir + pre + "target." + ext, mind: dir + pre + "target.mind", mode: mode, videos: videos, files: files, inAll: true };
      manifest.clients = (manifest.clients || []).filter(function (c) { return c.id !== id; });
      manifest.clients.push(newEntry);
      return fileImg(tf);
    }).then(function (img) {
      return compile([img]).then(function (buf) { zip.file(dir + pre + "target.mind", buf); return img; });
    }).then(function () {
      if (!all) return;
      say("Shared scan file (all.mind) ban rahi hai…");
      var list = manifest.clients.filter(function (c) { return c.inAll !== false; });
      return Promise.all(list.map(function (c) {
        if (c.id === id) return fileImg(tf);
        return loadImg(c.target);
      })).then(function (imgs) { return compile(imgs); })
        .then(function (buf) { zip.file("clients/all.mind", buf); });
    }).then(function () {
      zip.file("clients/index.json", JSON.stringify(manifest, null, 2));
      return zip.generateAsync({ type: "blob" });
    }).then(function (blob) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "memorixlive-" + id + ".zip";
      document.body.appendChild(a); a.click(); a.remove();
      say("ZIP download ho gayi.", "ok");
      $("out").style.display = "block";
      showLinks(id);
      $("base").addEventListener("input", function () { showLinks(id); });
    }).catch(function (e) {
      say("Masla: " + (e && e.message ? e.message : e), "err");
    }).then(function () { $("build").disabled = false; bar.style.display = "none"; });
  });

  function showLinks(id) {
    var base = ($("base").value.trim() || location.origin + location.pathname.replace(/admin\.html$/, "")).replace(/\/$/, "");
    var scan = base + "/scan.html?c=" + id;
    $("links").textContent = "Is yaad ka scanner link (QR isi ka hai): " + scan;
    try { QRCode.toCanvas($("qr"), scan, { width: 220, margin: 2 }); } catch (e) { $("qr").style.display = "none"; }
  }
})();
