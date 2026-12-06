// MemorixLive — license check (muddat wala license).
// Master (aap ki apni) copy mein license.json nahi hota -> site hamesha chalti hai (HM.licensed = false).
// Licensee wali copy mein config.js mein licensed:true hota hai aur license.json (client, expires) maujood hona zaroori hai.
// Muddat khatam ya file ghaib -> site band screen dikhati hai. (Yeh rukawat hai; asal hifazat hosting aap ke control mein rakhna hai.)
(function () {
  var HM = window.HM || {};
  var T = function (k, r) { return window.I18N ? I18N.t(k, r) : r; };

  function block(info) {
    var phone = (info && info.contact) || HM.phone || "";
    var who = (info && info.client) || "";
    document.documentElement.style.background = "#060914";
    document.body.innerHTML =
      '<div style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#060914;color:#fff;text-align:center;font-family:Inter,system-ui,sans-serif">' +
      '<div style="max-width:420px"><img src="logo.svg" alt="" width="64" height="64">' +
      '<h1 style="font-size:1.5rem;margin:16px 0 8px">' + T("lic.h", "License ki muddat khatam ho gayi") + '</h1>' +
      '<p style="color:#9aa3b8;line-height:1.8">' + T("lic.p", "Yeh service dobara chalane ke liye MemorixLive se rabta karein.") + '</p>' +
      (who ? '<p style="color:#9aa3b8;font-size:.9rem">' + String(who).replace(/[<>&]/g, "") + '</p>' : '') +
      '<p style="margin-top:18px"><a href="tel:' + phone.replace(/[^+\d]/g, "") + '" style="color:#e8c468;font-weight:600;direction:ltr;display:inline-block">' + phone + '</a></p></div></div>';
  }

  function banner(days) {
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;left:0;right:0;top:0;z-index:99998;background:#e8c468;color:#1a1405;text-align:center;padding:8px 12px;font:600 .85rem Inter,system-ui,sans-serif";
    d.textContent = T("lic.soon", "License jald khatam ho raha hai — baqi din") + ": " + days;
    document.body.appendChild(d);
  }

  fetch("license.json", { cache: "no-store" }).then(function (r) {
    var srv = r.headers.get("Date");
    if (!r.ok) return { missing: true, srv: srv };
    return r.json().then(function (j) { return { j: j, srv: srv }; }, function () { return { bad: true, srv: srv }; });
  }).then(function (res) {
    if (res.missing || res.bad) { if (HM.licensed) block(null); return; }
    var j = res.j || {};
    var exp = new Date(String(j.expires || "") + "T23:59:59+05:00");
    if (isNaN(exp.getTime())) { if (HM.licensed) block(j); return; }
    var now = new Date(), sd = res.srv ? new Date(res.srv) : null;
    if (sd && !isNaN(sd.getTime()) && sd > now) now = sd;   // server ki tareekh (agar phone ki ghari peechay ho)
    if (now > exp) { block(j); return; }
    var days = Math.ceil((exp - now) / 86400000);
    window.HM.licenseDaysLeft = days;
    if (days <= 7 && /admin\.html$/.test(location.pathname)) banner(days);
  }).catch(function () { /* internet nahi: offline chalne dein */ });
})();
