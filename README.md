# HM29Live — Scan the Memory. Watch it Live.

Mushtaque Ahmed Rajput — Digital Memories Creator

Static website (HTML/CSS/JS). Koi server zaroori nahi, GitHub Pages par chalti hai.

## Files

| File | Kaam |
|---|---|
| `index.html` | Main website: hero, services, Secret Wallet, rabta, footer mein aap ka naam |
| `scan.html` | Camera se tasveer scan, video + documents ka panel, "camera band karein" |
| `m.html?id=...` | QR / direct link se yaad kholna (camera ke baghair) |
| `admin.html` | Nayi yaad add karna (tasveer + video + docs) → ZIP |
| `vault.html` | PIN wala Secret Wallet (wasiyat, documents, projects) |
| `js/config.js` | Naam, phone, WhatsApp yahan badlein |
| `clients/` | Har client ka folder + `index.json` + `all.mind` |
| `images/services/` | Services ki photos (neeche dekhein) |

## 1) GitHub par shuru karna

1. github.com par naya repository banayein (masalan `hm29live`).
2. Is folder ki saari files upload karein (Add file → Upload files). `.nojekyll` file bhi.
3. Repo → Settings → Pages → Branch: `main` / root → Save.
4. Kuch der baad link milega: `https://<username>.github.io/hm29live/`

## 2) Services ki photos

`images/services/` mein yeh naam wali photos daalein (apne asal kaam ki behtar rahengi):
`wedding.jpg`, `birthday.jpg`, `rip.jpg`, `events.jpg`, `meetings.jpg`, `expo.jpg`
Photo na ho to rangeen gradient nazar aata hai. Photos 1200px chaurai aur 300KB tak rakhein.

## 3) Nayi yaad add karna (continue uploads)

1. Website par `admin.html` kholein (is page ko sirf aap use karein).
2. Client ID, title, scan wali tasveer, video, PDF/docs chunein → "Banayen".
3. ZIP download hogi. Extract karke `clients` folder GitHub repo mein upload/replace karein.
4. 1–2 minute baad scan chalne lagta hai. QR code bhi admin mein ban jata hai.

Tasveer jitni saaf aur tafseel wali ho, scan utna behtar. Sada rang ya bohat chhoti tasveer kam pehchani jati hai.

## 4) Apna domain, hosting aur CDN

- Domain khareedein (.com/.pk). GitHub Pages → Custom domain mein likhein, DNS mein CNAME dein.
- Behtar rasta: **Cloudflare** (free) — domain ke nameservers Cloudflare par karein. Isse CDN, HTTPS aur speed khud mil jati hai.
- Camera ke liye **HTTPS lazmi** hai (GitHub Pages aur Cloudflare dono deta hain).
- Bari videos GitHub mein na rakhein (100MB limit). Cloudflare R2 / Bunny CDN / Backblaze par rakh kar admin mein "video ka link" dein.

## 5) Secret Wallet

Abhi data usi device/browser mein AES-256 se encrypt hota hai (PIN se). PIN bhool gaye to wapas nahi aata. Device badalne ke liye encrypted cloud backup agla marhala hai.

## Agla marhala (jab clients barhein)

Backend (Supabase / Cloudflare R2): admin se seedha upload bina GitHub ke, har client ka login, wallet ka cloud backup, payments.
