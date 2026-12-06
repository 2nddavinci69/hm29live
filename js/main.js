// MemorixLive — shared page behaviour
(function () {
  var HM = window.HM || {};
  document.querySelectorAll("[data-hm]").forEach(function (el) {
    var k = el.getAttribute("data-hm");
    if (HM[k]) el.textContent = HM[k];
  });
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var msg = a.getAttribute("data-wa") || "Assalam o Alaikum, mujhe MemorixLive ki service chahiye.";
    a.href = "https://wa.me/" + (HM.whatsapp || "") + "?text=" + encodeURIComponent(msg);
  });
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
  if (burger && menu) {
    burger.addEventListener("click", function () { menu.classList.toggle("open"); });
    menu.addEventListener("click", function () { menu.classList.remove("open"); });
  }

  var els = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }
})();
