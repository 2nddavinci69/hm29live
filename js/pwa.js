// HM29Live — offline support: service worker register + "Offline" patti
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
  var bar;
  function show() {
    if (bar) return;
    bar = document.createElement("div");
    bar.textContent = "📴 Internet nahi hai — Offline mode (save ki hui yaadein chal rahi hain)";
    bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9999;padding:8px 12px;text-align:center;font:600 .8rem Inter,system-ui,sans-serif;background:#b8892b;color:#1a1405";
    document.body.appendChild(bar);
  }
  function hide() { if (bar) { bar.remove(); bar = null; } }
  function sync() { if (navigator.onLine) hide(); else show(); }
  window.addEventListener("online", sync);
  window.addEventListener("offline", sync);
  document.addEventListener("DOMContentLoaded", sync);
})();
