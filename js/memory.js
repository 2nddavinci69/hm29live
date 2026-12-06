// MemorixLive — memory viewer: video + documents + PDFs + photos, all downloadable.
// Used by scan.html (after a scan) and m.html (QR / direct link).
window.Memory = (function () {
  var EXT = {
    video: ["mp4", "webm", "mov", "m4v"],
    image: ["jpg", "jpeg", "png", "webp", "gif", "avif"],
    pdf: ["pdf"],
    doc: ["doc", "docx", "txt", "rtf", "odt"],
    sheet: ["xls", "xlsx", "csv"],
    slide: ["ppt", "pptx"],
    audio: ["mp3", "wav", "m4a", "ogg"]
  };
  var ICON = { video: "🎬", image: "🖼️", pdf: "📕", doc: "📄", sheet: "📊", slide: "📽️", audio: "🎵", file: "📎" };

  function T(k, r) { return window.I18N ? I18N.t(k, r) : r; }

  function typeOf(f) {
    if (f.type) return f.type;
    var m = (f.url || "").split("?")[0].split(".").pop().toLowerCase();
    for (var t in EXT) if (EXT[t].indexOf(m) > -1) return t;
    return "file";
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function fname(f) { return f.name || (f.url || "file").split("/").pop(); }

  function open(c, root, opts) {
    opts = opts || {};
    root.innerHTML = "";
    var box = el("div", "mem");
    var head = el("div");
    if (c.type) head.appendChild(el("span", "badge", c.type));
    head.appendChild(el("h2", null, c.title || T("m.default", "Yaad")));
    if (c.note) head.appendChild(el("p", "note", c.note));
    box.appendChild(head);

    // mode: "both" (video + docs, default) | "video" (sirf video) | "docs" (sirf PDF/photos/documents)
    var mode = c.mode === "video" || c.mode === "docs" ? c.mode : "both";
    var vids = mode === "docs" ? [] : [].concat(c.videos || c.video || []);
    var firstVideo = null;
    vids.forEach(function (v) {
      var url = typeof v === "string" ? v : v.url;
      var vd = el("video");
      vd.controls = true; vd.playsInline = true; vd.preload = "auto"; vd.src = url;
      if (c.poster) vd.poster = c.poster;
      box.appendChild(vd);
      if (!firstVideo) firstVideo = vd;
    });

    var files = (mode === "video" ? [] : (c.files || [])).map(function (f) { f.type = typeOf(f); return f; });
    vids.forEach(function (v) {
      var url = typeof v === "string" ? v : v.url;
      files.unshift({ name: (typeof v === "object" && v.name) || T("m.vdl", "Video download"), url: url, type: "video" });
    });

    var imgs = files.filter(function (f) { return f.type === "image"; });
    if (imgs.length) {
      var th = el("div", "thumbs");
      imgs.forEach(function (f) {
        var a = el("a"); a.href = f.url; a.target = "_blank"; a.rel = "noopener";
        var im = el("img"); im.src = f.url; im.alt = fname(f); im.loading = "lazy";
        a.appendChild(im); th.appendChild(a);
      });
      box.appendChild(th);
    }

    if (files.length) {
      var list = el("div", "files");
      files.forEach(function (f) {
        var row = el("div", "file");
        var ext = (f.name || f.url || "").split("?")[0].split(".").pop().toUpperCase().slice(0, 4);
        if (!ext || ext.length > 4 || /[^A-Z0-9]/.test(ext)) ext = "FILE";
        row.appendChild(el("span", "ficon sm ficon-" + (f.type || "file"), ext));
        row.appendChild(el("span", "fn", fname(f)));
        var view = el("a", "btn sm", T("m.view", "Dekhein")); view.href = f.url; view.target = "_blank"; view.rel = "noopener";
        var dl = el("a", "btn sm primary", T("m.dl", "⬇ Download")); dl.href = f.url; dl.setAttribute("download", fname(f));
        row.appendChild(view); row.appendChild(dl);
        list.appendChild(row);
      });
      box.appendChild(list);
    }
    root.appendChild(box);

    if (firstVideo && opts.autoplay) {
      var p = firstVideo.play();
      if (p && p.catch) p.catch(function () {
        firstVideo.muted = true;
        firstVideo.play().catch(function () {});
      });
    }
    return firstVideo;
  }

  function loadManifest() {
    return fetch("clients/index.json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) { return j.clients || []; });
  }

  return { open: open, loadManifest: loadManifest, typeOf: typeOf };
})();
