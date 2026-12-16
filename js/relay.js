// MemorixLive — phone se TV/LED tak paighaam (sirf yaad ki id jati hai, video nahi).
// Ek chhoti free "dak" service (ntfy.sh) istemal hoti hai. Har TV ka apna khufiya code hota hai.
// Apni service lagani ho to config.js mein likhein:  window.MX_RELAY = "https://aap-ka-server";
window.MXRelay = (function () {
  var base = (window.MX_RELAY || "https://ntfy.sh").replace(/\/+$/, "");
  function url(code) { return base + "/memorixlive-" + encodeURIComponent(code); }

  function cleanCode(c) { return String(c || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 24); }

  function newCode() {
    var a = new Uint8Array(8), s = "";
    (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) s += "abcdefghjkmnpqrstuvwxyz23456789".charAt(a[i] % 31);
    return s;
  }

  // phone: TV ko batayein ke kaun si yaad chalani hai
  function send(code, id) {
    return fetch(url(code), { method: "POST", body: JSON.stringify({ id: id, t: Date.now() }) })
      .then(function (r) { if (!r.ok) throw new Error("relay " + r.status); });
  }

  // TV: paighaam ka intezar. onState(true/false) = jura hua / toota hua.
  function listen(code, onId, onState) {
    var es = null, stopped = false, retry = null;
    function open() {
      if (stopped) return;
      es = new EventSource(url(code) + "/sse");
      es.onopen = function () { onState && onState(true); };
      es.onerror = function () {
        onState && onState(false);
        try { es.close(); } catch (e) {}
        retry = setTimeout(open, 3000);   // khud dobara jurne ki koshish
      };
      es.onmessage = function (ev) {
        try {
          var m = JSON.parse(ev.data);
          if (m.event && m.event !== "message") return;
          var p = JSON.parse(m.message);
          if (p && p.id) onId(String(p.id));
        } catch (e) {}
      };
    }
    open();
    return function () { stopped = true; clearTimeout(retry); try { es.close(); } catch (e) {} };
  }

  return { send: send, listen: listen, newCode: newCode, cleanCode: cleanCode };
})();
