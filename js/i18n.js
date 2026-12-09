// MemorixLive — language switch: Roman Urdu (default) / اردو / English.
// HTML mein original Roman Urdu text hi likha hai; yahan sirf Urdu aur English tarjume hain.
(function () {
  var L = "roman";
  try { L = localStorage.getItem("hm_lang") || "roman"; } catch (e) {}
  if (["roman", "ur", "en"].indexOf(L) < 0) L = "roman";
  var D = { ur: {}, en: {} };
  function a(k, ur, en) { D.ur[k] = ur; D.en[k] = en; }

  // ---------- common / header
  a("nav.services", "خدمات", "Services");
  a("nav.how", "طریقۂ کار", "How it works");
  a("nav.vault", "خفیہ والٹ", "Secret Wallet");
  a("nav.offline", "آف لائن", "Offline");
  a("nav.contact", "رابطہ", "Contact");
  a("nav.scan", "📷 اسکین کریں", "📷 Scan");
  a("nav.home", "ہوم", "Home");
  a("nav.close", "✕ بند", "✕ Close");

  a("nav.partner", "پارٹنر", "Partner");
  a("p.eyebrow", "شراکت", "Partnership");
  a("p.title", "ہمارے <span class=\"gold\">پارٹنر</span> بنیں", "Become our <span class=\"gold\">partner</span>");
  a("p.lead", "فوٹوگرافر، فریم شاپ، ویڈنگ پلانر یا حج/عمرہ ایجنٹ ہیں؟ اپنے گاہک کو ممورکس لائیو سے ملوائیں اور ہر نئی فروخت پر کمیشن کمائیں۔", "Photographer, frame shop, wedding planner or Hajj/Umrah agent? Introduce your customers to MemorixLive and earn commission on every new sale.");
  a("p.h1", "1. اپلائی کریں", "1. Apply");
  a("p.t1", "واٹس ایپ پر اپنا نام اور کام بتائیں۔ آپ کو اپنا ریفرل کوڈ ملے گا۔", "Message us on WhatsApp with your name and work. You get your own referral code.");
  a("p.h2", "2. گاہک بھیجیں", "2. Send customers");
  a("p.t2", "گاہک کو اپنا کوڈ یا لنک دیں۔ وہ آرڈر کے وقت کوڈ بتائے۔", "Give the customer your code or link. They quote it when ordering.");
  a("p.h3", "3. کمیشن پائیں", "3. Earn commission");
  a("p.t3", "پوری ادائیگی ملنے کے بعد ہر مہینے جاز کیش/ایزی پیسہ سے کمیشن۔", "Commission by JazzCash/Easypaisa every month, after full payment is received.");
  a("p.btn", "🤝 پارٹنر بننے کے لیے واٹس ایپ", "🤝 WhatsApp to become a partner");

  // ---------- index
  a("t.index", "ممورکس لائیو — یاد کو اسکین کریں، لائیو دیکھیں", "MemorixLive — Scan the Memory. Watch it Live.");
  a("h.eyebrow", "ڈیجیٹل یادیں • لائیو", "Digital Memories • Live");
  a("h.title", "تصویر اسکین کریں،<br><span class=\"gold\">یاد لائیو دیکھیں۔</span>", "Scan the photo,<br><span class=\"gold\">watch the memory live.</span>");
  a("h.lead", "فریم میں لگی تصویر، کارڈ یا کسی بھی تصویر کو فون سے اسکین کریں — فوراً ویڈیو چل پڑتی ہے، ساتھ ہی پی ڈی ایف، دستاویزات اور تصاویر ڈاؤن لوڈ کے لیے مل جاتی ہیں۔ کیمرا ہٹا دیں تب بھی ویڈیو چلتی رہتی ہے۔",
    "Scan a framed photo, card or any image with your phone — the video starts instantly, and PDFs, documents and photos are ready to download. Even if you move the camera away, the video keeps playing.");
  a("h.cta1", "📷 ابھی اسکین کریں", "📷 Scan Now");
  a("h.cta2", "خدمات دیکھیں", "View services");
  a("h.s1", "<b>1 اسکین</b>ویڈیو + دستاویزات", "<b>1 Scan</b>Video + Docs");
  a("h.s2", "<b>🔒 پن</b>خفیہ والٹ", "<b>🔒 PIN</b>Secret Wallet");
  a("h.s3", "<b>∞</b>نئی اپ لوڈز", "<b>∞</b>New uploads");

  a("s.eyebrow", "ہماری خدمات", "Our Services");
  a("s.title", "ہر خاص موقع کے لیے <span class=\"gold\">ڈیجیٹل یادیں</span>", "Digital Memories for <span class=\"gold\">every special occasion</span>");
  a("s.lead", "آپ کی تصویر یا کارڈ کو زندہ یاد بنا دیتے ہیں۔", "We turn your photo or card into a living memory.");
  a("s1.h", "حج، عمرہ اور زیارات کی یادیں", "Hajj, Umrah & Ziaraten Memories");
  a("s1.p", "سفر اور زیارتوں کی یادگار، گروپ کی رہنمائی، دعا کارڈز اور واپسی کا استقبالی کارڈ۔ آف لائن بھی چلتا ہے۔", "Keepsakes of your journey and ziyarat, group guidance, dua cards and a welcome-home card. Works offline too.");
  a("s2.h", "شادی اور ولیمہ", "Wedding & Valima");
  a("s2.p", "نکاح، مہندی، بارات اور ولیمے کی ویڈیو، البم اور دعوت نامہ ایک اسکین میں۔", "Nikah, mehndi, baraat and valima videos, albums and invitations in a single scan.");
  a("s3.h", "سالگرہ", "Birthday");
  a("s3.p", "بچوں اور بڑوں کی سالگرہ کی یادیں، مبارکباد اور ویڈیو پیغام۔", "Birthday memories for kids and adults, wishes and video messages.");
  a("s4.h", "مرحوم / آر آئی پی خراجِ عقیدت", "In Loving Memory / RIP Tribute");
  a("s4.p", "محترم شخصیت کی یاد میں باادب ڈیجیٹل خراجِ عقیدت: تصاویر، دعا، زندگی کا سفر۔", "A respectful digital tribute to a loved one: photos, duas, and the story of a life.");
  a("s5.h", "تقریبات", "Events");
  a("s5.p", "فنکشن، فیملی گیدرنگ اور کارپوریٹ تقریبات کی لائیو یادگار۔", "A live keepsake of functions, family gatherings and corporate events.");
  a("s6.h", "میٹنگز اور کانفرنسز", "Meetings & Conferences");
  a("s6.p", "پریزنٹیشن، منٹس اور دستاویزات اسکین کرتے ہی حاضرین کے فون پر۔", "Presentations, minutes and documents land on attendees' phones the moment they scan.");
  a("s7.h", "ایکسپو اور برانڈ اشتہارات", "Expo & Brand Ads");
  a("s7.p", "اسٹال کے پوسٹر کو اسکین کروا کر پروڈکٹ ویڈیو، کیٹلاگ اور رابطہ دکھائیں۔", "Let visitors scan your stall poster to see product videos, catalogues and contact details.");
  a("s8.h", "ٹور، پکنک اور سفر", "Tour, Picnic & Travelling");
  a("s8.p", "سیر و تفریح، پکنک اور سفر کی یادیں: البم، ویڈیو اور تصاویر ایک اسکین میں۔", "Memories of trips, picnics and travel: albums, videos and photos in one scan.");

  a("w.eyebrow", "طریقہ", "How it works");
  a("w.title", "صرف <span class=\"gold\">3 قدم</span>", "Just <span class=\"gold\">3 steps</span>");
  a("w1.h", "اسکین کریں", "Scan");
  a("w1.p", "ممورکس لائیو کھولیں، کیمرا فریم کی تصویر یا کیو آر پر رکھیں۔", "Open MemorixLive and point the camera at the framed photo or QR.");
  a("w2.h", "ویڈیو چلے", "Video plays");
  a("w2.p", "پہچان ہوتے ہی اس یاد کی ویڈیو، دستاویزات، پی ڈی ایف اور تصاویر سامنے آ جاتی ہیں۔", "As soon as it is recognised, the memory's video, documents, PDFs and photos appear.");
  a("w3.h", "ڈاؤن لوڈ اور شیئر", "Download & share");
  a("w3.p", "کیمرا بند کر دیں، ویڈیو چلتی رہے۔ ہر فائل ڈاؤن لوڈ ہو سکتی ہے۔", "Turn the camera off and the video keeps playing. Every file can be downloaded.");
  a("w4.h", "آف لائن بھی چلے", "Works offline too");
  a("w4.p", "سفر (خاص کر حج/عمرہ) سے پہلے یاد محفوظ کریں۔ سگنل نہ ہو تب بھی ویڈیو اور دستاویزات چلیں گی۔", "Save the memory before a trip (especially Hajj/Umrah). Videos and documents play even with no signal.");

  a("v.eyebrow", "خفیہ والٹ", "Secret Wallet");
  a("v.title", "وصیت اور رازوں کی <span class=\"gold\">حفاظت</span>", "Keep your will and secrets <span class=\"gold\">safe</span>");
  a("v.lead", "وصیت، اہم دستاویزات، پروجیکٹس اور وہ چیزیں جو صرف آپ دیکھنا چاہتے ہیں — پن کوڈ کے پیچھے محفوظ۔", "Your will, important documents, projects and anything only you should see — protected behind a PIN code.");
  a("v.l1", "پن سے لاک، فائلیں آپ کے ڈیوائس پر انکرپٹ ہوتی ہیں", "PIN lock — files are encrypted on your own device");
  a("v.l2", "وصیت، پراپرٹی پیپرز، شناختی کاغذات، پروجیکٹس، نوٹس", "Will, property papers, ID, projects, notes");
  a("v.l3", "پن کے بغیر کوئی نہیں کھول سکتا", "Nobody can open it without the PIN");
  a("v.btn", "🔐 والٹ کھولیں", "🔐 Open the Wallet");

  a("c.eyebrow", "رابطہ", "Contact");
  a("c.title", "اپنی <span class=\"gold\">یادیں لائیو</span> کروائیں", "Make your <span class=\"gold\">memories live</span>");
  a("c.lead", "اپنی تقریب یا یاد کے لیے ابھی بات کریں۔", "Talk to us now about your event or memory.");
  a("c.wa", "💬 واٹس ایپ", "💬 WhatsApp");
  a("c.call", "📞 کال کریں", "📞 Call");
  a("c.mob", "📱 موبائل / واٹس ایپ: <b class=\"gold\" dir=\"ltr\">+92-321-2100966</b>", "📱 Mobile / WhatsApp: <b class=\"gold\" dir=\"ltr\">+92-321-2100966</b>");
  a("f.scan", "اسکین", "Scan");
  a("f.vault", "خفیہ والٹ", "Secret Wallet");
  a("f.phone", "📱 <span dir=\"ltr\">+92-321-2100966</span> (موبائل / واٹس ایپ)", "📱 <span dir=\"ltr\">+92-321-2100966</span> (Mobile / WhatsApp)");

  // ---------- scan page
  a("t.scan", "اسکین — ممورکس لائیو", "Scan — MemorixLive");
  a("sc.eyebrow", "ممورکس لائیو اسکینر", "MemorixLive Scanner");
  a("sc.h1", "تصویر کو <span class=\"gold\">اسکین</span> کریں", "<span class=\"gold\">Scan</span> the photo");
  a("sc.note", "کیمرا فریم کی تصویر پر رکھیں۔ پہچان ہوتے ہی ویڈیو اور دستاویزات کھل جائیں گی۔", "Point the camera at the framed photo. The video and documents open as soon as it is recognised.");
  a("sc.start", "📷 کیمرا چلائیں", "📷 Start camera");
  a("sc.off", "📥 سفر سے پہلے آف لائن محفوظ کریں", "📥 Save offline before you travel");
  a("sc.stop", "📷 کیمرا بند کریں (ویڈیو چلتی رہے گی)", "📷 Turn camera off (video keeps playing)");
  a("sc.again", "🔄 دوبارہ اسکین", "🔄 Scan again");
  a("sc.aim", "کیمرا تصویر پر رکھیں…", "Point the camera at the photo…");
  a("sc.camfail", "کیمرا شروع نہیں ہو سکا۔ اجازت (Permission) چیک کریں۔", "Could not start the camera. Please check the camera permission.");
  a("sc.camslow", "کیمرا شروع نہیں ہوا۔ براؤزر میں کیمرے کی اجازت (Allow) دیں اور صفحہ دوبارہ کھولیں۔", "The camera did not start. Allow camera access in your browser and reload the page.");
  a("sc.found", "مل گئی! ویڈیو تیار ہو رہی ہے…", "Found it! Getting the video ready…");
  a("sc.running", "کیمرا چل رہا ہے…", "Camera is running…");
  a("sc.next", "اگلی تصویر اسکین کریں…", "Scan the next photo…");
  a("sc.nolib", "اسکینر کی لائبریریاں لوڈ نہیں ہوئیں۔ انٹرنیٹ چیک کر کے صفحہ دوبارہ کھولیں۔", "The scanner libraries did not load. Check your internet and reload the page.");
  a("sc.prep", "تیاری ہو رہی ہے…", "Getting ready…");
  a("sc.nomem", "یہ یاد نہیں ملی", "This memory was not found");
  a("sc.none", "ابھی کوئی یاد رجسٹر نہیں ہوئی۔ ایڈمن سے پہلی یاد شامل کریں۔", "No memory is registered yet. Ask the admin to add the first one.");
  a("sc.starting", "کیمرا شروع ہو رہا ہے…", "Starting the camera…");
  a("sc.err", "کوئی مسئلہ آ گیا۔", "Something went wrong.");

  // ---------- memory viewer
  a("m.default", "یاد", "Memory");
  a("m.view", "دیکھیں", "View");
  a("m.dl", "⬇ ڈاؤن لوڈ", "⬇ Download");
  a("m.vdl", "ویڈیو ڈاؤن لوڈ", "Video download");
  a("m.loading", "یاد لوڈ ہو رہی ہے…", "Loading the memory…");
  a("m.notfound", "یہ یاد نہیں ملی۔", "This memory was not found.");
  a("m.loadfail", "لوڈ نہیں ہو سکی۔", "Could not load it.");
  a("t.m", "یاد — ممورکس لائیو", "Memory — MemorixLive");

  // ---------- offline page
  a("t.off", "آف لائن محفوظ کریں — ممورکس لائیو", "Save Offline — MemorixLive");
  a("o.eyebrow", "سفر کے لیے", "For your journey");
  a("o.title", "<span class=\"gold\">آف لائن</span> محفوظ کریں 📥", "Save <span class=\"gold\">offline</span> 📥");
  a("o.lead", "حج، عمرہ یا کسی بھی سفر سے پہلے، <b>انٹرنیٹ چلتا ہو تب</b>، یہاں سے اپنی یاد (ویڈیو، دستاویزات اور اسکین فائل) فون میں محفوظ کر لیں۔ پھر سگنل نہ ہو تب بھی اسکین اور ویڈیو چلیں گے۔",
    "Before Hajj, Umrah or any trip, <b>while your internet is working</b>, save your memory (video, documents and scan file) onto your phone here. Then scanning and video work even with no signal.");
  a("o.h3", "پہلے یہ 3 کام کریں", "Do these 3 things first");
  a("o.steps", "1) اس صفحے پر انٹرنیٹ کے ساتھ آئے ہیں (ابھی آپ ہیں)۔<br>2) نیچے اپنی یاد کے سامنے <b>آف لائن سیو</b> دبائیں اور \"محفوظ ہو گیا ✓\" کا انتظار کریں۔<br>3) براؤزر مینو سے <b>\"Add to Home screen\"</b> (انسٹال) کر لیں، تاکہ فون اس ویب سائٹ کا ڈیٹا نہ ہٹائے۔",
    "1) You are on this page with internet right now.<br>2) Press <b>Save offline</b> next to your memory below and wait for \"Saved ✓\".<br>3) From the browser menu choose <b>\"Add to Home screen\"</b> (Install) so the phone does not clear this website's data.");
  a("o.warn", "دھیان رکھیں: اگر ویڈیو کسی باہر کے لنک (دوسری ویب سائٹ) پر ہے تو وہ آف لائن سیو نہیں ہوتی۔ نئی یا بدلی ہوئی یاد کے بعد دوبارہ \"آف لائن سیو\" دبائیں۔",
    "Note: a video hosted on an outside link (another website) cannot be saved offline. After a memory is new or changed, press \"Save offline\" again.");
  a("o.online", "✅ انٹرنیٹ چل رہا ہے۔", "✅ Internet is working.");
  a("o.offnet", "📴 انٹرنیٹ نہیں ہے — سیو صرف انٹرنیٹ کے ساتھ ہو سکتا ہے۔", "📴 No internet — saving only works with internet.");
  a("o.space", "فون میں جگہ: {u} استعمال، {f} باقی۔", "Phone storage: {u} used, {f} free.");
  a("o.isSaved", "✓ آف لائن محفوظ ہے", "✓ Saved offline");
  a("o.notSaved", "ابھی آف لائن سیو نہیں", "Not saved offline yet");
  a("o.saveBtn", "📥 آف لائن سیو", "📥 Save offline");
  a("o.reBtn", "🔄 دوبارہ سیو", "🔄 Save again");
  a("o.saving", "سیو ہو رہا ہے…", "Saving…");
  a("o.done", "✓ محفوظ ہو گیا", "✓ Saved");
  a("o.ext", " — {n} باہر کے لنک والی فائل سیو نہیں ہوئی", " — {n} file(s) on outside links were not saved");
  a("o.fail", "سیو نہیں ہوا: {e} (انٹرنیٹ چیک کریں)", "Not saved: {e} (check your internet)");
  a("o.open", "▶ کھولیں", "▶ Open");
  a("o.del", "آف لائن کاپی ہٹائیں", "Remove the offline copy");
  a("o.empty", "ابھی کوئی یاد موجود نہیں۔", "No memories yet.");
  a("o.listfail", "یادوں کی فہرست لوڈ نہیں ہوئی۔ انٹرنیٹ چیک کریں۔", "Could not load the list of memories. Check your internet.");

  // ---------- vault
  a("t.vault", "خفیہ والٹ — ممورکس لائیو", "Secret Wallet — MemorixLive");
  a("va.eyebrow", "خفیہ والٹ", "Secret Wallet");
  a("va.title", "آپ کا <span class=\"gold\">محفوظ</span> والٹ 🔐", "Your <span class=\"gold\">secure</span> wallet 🔐");
  a("va.setupH", "پہلی دفعہ پن بنائیں", "Create your PIN (first time)");
  a("va.setupN", "کم از کم 6 ہندسے۔ <b>پن بھول گئے تو ڈیٹا واپس نہیں آ سکتا</b> — کوئی بھی (ممورکس لائیو سمیت) اسے کھول نہیں سکتا۔",
    "At least 6 digits. <b>If you forget the PIN the data cannot be recovered</b> — nobody (MemorixLive included) can open it.");
  a("va.pin1", "نیا پن", "New PIN");
  a("va.pin2", "پن دوبارہ", "Repeat PIN");
  a("va.make", "والٹ بنائیں", "Create wallet");
  a("va.unlockH", "پن درج کریں", "Enter your PIN");
  a("va.open", "کھولیں", "Open");
  a("va.reset", "پن بھول گئے؟ والٹ ریسیٹ (سارا ڈیٹا ڈیلیٹ)", "Forgot PIN? Reset wallet (deletes all data)");
  a("va.newH", "نئی چیز محفوظ کریں", "Save a new item");
  a("va.name", "نام", "Name");
  a("va.cat", "کیٹیگری", "Category");
  a("va.c1", "وصیت", "Will");
  a("va.c2", "اہم دستاویز", "Important document");
  a("va.c3", "پروجیکٹ", "Project");
  a("va.c4", "راز / خفیہ نوٹ", "Secret note");
  a("va.c5", "دیگر", "Other");
  a("va.note", "نوٹ (یا صرف فائل چنیں)", "Note (or just choose a file)");
  a("va.notePh", "یہاں لکھیں…", "Write here…");
  a("va.titlePh", "وصیت 2026", "Will 2026");
  a("va.file", "فائل (پی ڈی ایف، تصویر، دستاویز…)", "File (PDF, photo, document…)");
  a("va.save", "🔒 محفوظ کریں", "🔒 Save");
  a("va.lock", "لاک کریں", "Lock");
  a("va.items", "آپ کی چیزیں", "Your items");
  a("va.foot", "اس وقت والٹ اسی ڈیوائس/براؤزر میں انکرپٹڈ محفوظ ہوتا ہے (AES-256، پن سے)۔ براؤزر ڈیٹا صاف کرنے یا ڈیوائس بدلنے پر یہ نہیں ملے گا — بعد کے ورژن میں انکرپٹڈ کلاؤڈ بیک اپ شامل ہوگا۔",
    "For now the wallet is stored encrypted on this device/browser only (AES-256, from your PIN). If you clear browser data or change device it will not be there — an encrypted cloud backup will come in a later version.");
  a("va.close", "بند", "Close");
  a("va.short", "پن کم از کم 6 ہندسوں کا ہو۔", "The PIN must be at least 6 digits.");
  a("va.nomatch", "دونوں پن برابر نہیں۔", "The two PINs do not match.");
  a("va.cantMake", "والٹ نہیں بن سکا۔", "Could not create the wallet.");
  a("va.wait", "تھوڑا انتظار کریں ({s} سیکنڈ)۔", "Please wait a little ({s}s).");
  a("va.wrong", "غلط پن۔", "Wrong PIN.");
  a("va.confirmReset", "والٹ کا سارا ڈیٹا ہمیشہ کے لیے ڈیلیٹ ہو جائے گا۔ پکا؟", "All wallet data will be deleted forever. Are you sure?");
  a("va.need", "نام اور نوٹ یا فائل ضروری ہے۔", "A name and a note or file are required.");
  a("va.saved", "محفوظ ہو گیا ✅", "Saved ✅");
  a("va.savefail", "سیو نہیں ہو سکا۔", "Could not save.");
  a("va.none", "ابھی کچھ محفوظ نہیں۔", "Nothing saved yet.");
  a("va.read", "پڑھیں", "Read");
  a("va.openf", "⬇ کھولیں", "⬇ Open");
  a("va.confirmDel", "یہ چیز ڈیلیٹ کریں؟", "Delete this item?");

  a("lic.h", "لائسنس کی مدت ختم ہو گئی", "Your license has expired");
  a("lic.p", "یہ سروس دوبارہ چلانے کے لیے ممورکس لائیو سے رابطہ کریں۔", "Please contact MemorixLive to reactivate this service.");
  a("lic.soon", "لائسنس جلد ختم ہو رہا ہے — باقی دن", "License expires soon — days left");

  a("t.card", "مشتاق احمد راجپوت — ڈیجیٹل وزٹنگ کارڈ | ممورکس لائیو", "Mushtaque Ahmed Rajput — Digital Visiting Card | MemorixLive");
  a("cd.role", "ڈیجیٹل میموریز کریٹر", "Digital Memories Creator");
  a("cd.tag", "تصویر اسکین کریں، یاد لائیو دیکھیں — ویڈیو، پی ڈی ایف اور تصاویر ایک اسکین میں۔", "Scan the photo, watch the memory live — video, PDFs and photos in one scan.");
  a("cd.call", "📞 کال کریں", "📞 Call");
  a("cd.wa", "💬 واٹس ایپ", "💬 WhatsApp");
  a("cd.save", "👤 کانٹیکٹ سیو کریں", "👤 Save contact");
  a("cd.share", "🔗 شیئر کریں", "🔗 Share");
  a("cd.scan", "📷 ڈیمو: تصویر اسکین کر کے دیکھیں", "📷 Demo: scan a photo and see");
  a("cd.svc", "ہماری خدمات", "Our Services");
  a("cd.s1", "حج / عمرہ / زیارات", "Hajj / Umrah / Ziaraten");
  a("cd.s2", "شادی اور ولیمہ", "Wedding & Valima");
  a("cd.s3", "سالگرہ", "Birthday");
  a("cd.s4", "آر آئی پی خراجِ عقیدت", "RIP Tribute");
  a("cd.s5", "تقریبات", "Events");
  a("cd.s6", "میٹنگز", "Meetings");
  a("cd.s7", "ایکسپو / برانڈ اشتہارات", "Expo / Brand Ads");
  a("cd.s8", "ٹور / پکنک", "Tour / Picnic");
  a("cd.qr", "اس کارڈ کا کیو آر", "QR of this card");
  a("cd.qrn", "کسی کو دکھائیں، وہ اسکین کر کے کارڈ کھول لے گا۔", "Show it to anyone — they scan it and open this card.");

  function t(k, roman, vars) {
    var s = roman;
    if (L !== "roman" && D[L][k] != null) s = D[L][k];
    if (vars) for (var n in vars) s = s.split("{" + n + "}").join(vars[n]);
    return s;
  }

  function apply() {
    var root = document.documentElement;
    root.lang = L === "ur" ? "ur" : L === "en" ? "en" : "ur-Latn";
    root.dir = L === "ur" ? "rtl" : "ltr";
    root.setAttribute("data-lang", L);
    document.querySelectorAll("[data-i18n],[data-i18n-html]").forEach(function (el) {
      var html = el.hasAttribute("data-i18n-html"), k = el.getAttribute(html ? "data-i18n-html" : "data-i18n");
      if (el.__roman == null) el.__roman = html ? el.innerHTML : el.textContent;
      var v = L === "roman" ? el.__roman : (D[L][k] != null ? D[L][k] : el.__roman);
      if (html) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      if (el.__rph == null) el.__rph = el.getAttribute("placeholder") || "";
      var k = el.getAttribute("data-i18n-ph");
      el.setAttribute("placeholder", L === "roman" ? el.__rph : (D[L][k] != null ? D[L][k] : el.__rph));
    });
  }

  function switcher() {
    var box = document.createElement("div");
    box.className = "langsw"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Language");
    [["roman", "Roman"], ["ur", "اردو"], ["en", "EN"]].forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = p[1]; b.setAttribute("data-l", p[0]);
      if (p[0] === L) b.className = "on";
      b.addEventListener("click", function () {
        if (p[0] === L) return;
        try { localStorage.setItem("hm_lang", p[0]); } catch (e) {}
        location.reload();
      });
      box.appendChild(b);
    });
    var slot = document.getElementById("langsw");
    if (slot) { slot.appendChild(box); return; }
    var wrap = document.querySelector(".nav .wrap");
    if (!wrap) return;
    var burger = wrap.querySelector(".burger");
    if (burger) wrap.insertBefore(box, burger);
    else { var last = wrap.lastElementChild; wrap.insertBefore(box, last); }
  }

  window.I18N = { t: t, lang: function () { return L; } };
  apply();
  switcher();
})();
