MemorixLive — sirf-camera scan page
====================================

Yeh page kya karta hai
- Khulte hi sirf camera nazar aata hai (koi logo, menu, button ya intro nahi), aur us par scan ka animation (teal kone aur chalti hui line) chalta hai.
- Isi camera se do kaam hote hain:
  1) frame ki tasveer scan karna  -> us yaad ka video aur documents khul jate hain
  2) QR code scan karna           -> us yaad ka video aur documents seedha khul jate hain
- Video ya document ka panel sirf scan ke baad neeche se khulta hai (jaise abhi scan.html mein).
- Aap ki baqi website (index.html, scan.html, m.html, vault.html ...) mein kuch nahi badla.

Upload karne ki files (GitHub repo mein, root par)
  camera.html            -> root folder mein
  manifest-camera.json   -> root folder mein (phone par icon lagane ke liye)
  tv.html                -> root folder mein (TV / LED ka page)
  js/relay.js            -> js folder mein (phone se TV tak paighaam)
  js/camera.js           -> js folder mein
  lib-jsqr.js            -> root folder mein (QR parhne ki library)
  lib-jsqr.LICENSE.txt   -> root folder mein (library ka license, hatayein nahi)

Page ka link
  https://memorixlive.com/camera.html            -> saari yaadon par scan
  https://memorixlive.com/camera.html?c=hm-0001  -> sirf us client ki tasveer par scan

QR code mein yeh sab chalte hain
  m.html?id=hm-0001   scan.html?c=hm-0001   camera.html?c=hm-0001   ya sirf   hm-0001

Zaroori baatein
1) Camera khud shuru hota hai. Pehli dafa browser camera ki ijazat (Allow) mangta hai.
2) Kuch phones bina tap ke awaz wali video chalne nahi dete. Aisa ho to video bina awaz ke chalti hai
   aur neeche "Awaz chalu karein" ka button aata hai.
3) Pehle jo QR codes chhape hain (m.html?id=...) wo pehle ki tarah scan.html ka intro page kholte hain.
   Agar chahte hain ke QR scan par bhi seedha camera-only page khule, to m.html mein sirf yeh ek line badlein:
     purani:  location.replace("scan.html" + ...
     nayi:    location.replace("camera.html" + ...
   (m.html ki line 35 mein "scan.html" ki jagah "camera.html" likh dein.)
4) camera.html bhi scan.html ki tarah js/license.js load karta hai, taake licensee wali copies mein license ka nizam wahi rahe.
5) Yeh page search engines se chhupa hua hai (noindex), taake scan.html ke saath duplicate na bane.

Phone ki screen par icon (seedha camera)
- Scan ke baad neeche panel mein "Is scanner ko phone par lagayein" ka button aata hai (Android Chrome par).
  Dabane se "Scan" naam ka icon phone ki home screen par lag jata hai; icon dabate hi seedha camera khulta hai.
  Chrome ke menu (teen nuqte) mein "Install app" / "Add to Home screen" se bhi lag jata hai.
- iPhone par button nahi hota (Apple allow nahi karta): panel mein likha aata hai "Share > Add to Home Screen" dabayein.
- Icon ki tasveer wahi hai jo aap ki site ke icon-192.png aur icon-512.png hain (pehle se repo mein maujood).
- Tip: frame ke saath chhape card par likh dein: "Scan karne ke liye pehli dafa camera.html kholein, phir icon phone par laga lein."


TV / LED par video chalana
Kaise chalta hai
1) TV ke browser (ya Fire Stick, Android TV, mini PC, laptop HDMI se) mein kholein:  https://memorixlive.com/tv.html
   "Shuru karein" par OK dabayein. TV par ek QR aa jata hai.
2) Mehmaan apne phone se TV ka QR scan karta hai -> phone par camera.html?tv=<code> khulta hai.
3) Phir wohi frame ki tasveer (ya QR) scan karta hai -> video TV/LED par chalti hai. Phone sirf scanner ban jata hai.
Ek TV ka code har dafa wohi rehta hai (us TV ke browser mein yaad rehta hai). Naya code chahiye to tv.html?code=koi8harf likhein.
Ek hi TV par kai phone scan kar sakte hain; naya scan pehli video khatam hone ke baad chalta hai.
tv.html?loop=1 : video khatam hone par dobara chale (dukaan ke display ke liye).

Zaroori baatein
- Phone se TV tak paighaam ek free public service (ntfy.sh) se jata hai. Sirf yaad ki id jati hai, video nahi; video aap ke Bunny/GitHub se hi aati hai.
  Koi TV ka code jaanta ho to us TV par video chala sakta hai, is liye code ko QR ke zariye hi dein. Agar yeh service band ho jaye ya aap apna server chahein,
  js/config.js mein ek line likhein:  window.MX_RELAY = "https://aap-ka-server";
- Kuch TV browsers awaz wali video khud nahi chalate. "Shuru karein" par OK dabane se aksar masla hal ho jata hai.
- TV aur phone, dono ko internet chahiye.
- Yeh sandbox mein nakli relay se test hua hai. Asli ntfy.sh aur asli TV par pehle ek dafa ghar par test kar lein.
