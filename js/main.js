// MemorixLive — shared page behaviour
(function () {
  var HM = window.HM || {};
  document.querySelectorAll("[data-hm]").forEach(function (el) {
    var k = el.getAttribute("data-hm");
    if (HM[k]) el.textContent = HM[k];
  });
  // Partner referral code: ?ref=ALI01 yaad rakha jata hai aur WhatsApp message mein jud jata hai
  var ref = "";
  try {
    var q = new URLSearchParams(location.search).get("ref");
    if (q && /^[A-Za-z0-9_-]{2,20}$/.test(q)) localStorage.setItem("hm_ref", q.toUpperCase());
    ref = localStorage.getItem("hm_ref") || "";
  } catch (e) {}
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var msg = a.getAttribute("data-wa") || "Assalam o Alaikum, mujhe MemorixLive ki service chahiye.";
    if (ref && !/partner/i.test(msg)) msg += " (Referral code: " + ref + ")";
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
