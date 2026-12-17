# Greeting cards

Live site: https://jhaasryan-maker.github.io/cards/

| Page | What it is |
|---|---|
| `store.html` | Public catalogue for customers: every design, sample button, prices, "Order this card" (→ `order.html?d=ID`). |
| `order.html` | Customer order form: ₹25 / ₹45 (music & voice), names, message, WhatsApp number, voice note (record or file, max 60 s, uploaded to `voices/orders/…`), UPI payment (deep link + QR), 12-digit UTR, then opens WhatsApp to the owner. |
| `status.html` | `?t=TOKEN` customer's order status (polls every 10 s): waiting → card link with Share/Copy, or rejected → WhatsApp us. |
| `rec.js`, `qrcode.min.js` | Voice recorder used by order.html; QR code library (MIT). |
| `index.html` | Card viewer. `?c=CODE` opens a card. `?preview=ID` shows a design with sample text (no database). |
| `<id>/index.html` | Same viewer, one folder per design, so the WhatsApp link preview shows that design's picture. **Generated – do not edit.** The Card Maker shares links like `…/cards/newyear/?c=CODE`. Old links `…/cards/?c=CODE` still work. |
| `maker.html` | Card Maker (owner only, email sign-in). Tabs: Make card, Orders (approve = card created from the order + “Send link on WhatsApp” to the customer; reject). `maker.html?tab=orders` opens Orders. |
| `designs.js` | Settings (prices, WhatsApp number) + the list of designs (names, Telugu names, categories, sample message). Shared by all pages. |
| `d/<id>.js` | One file per design: its look (CSS + HTML), animation, and music. The viewer loads only the file of the card being opened. |
| `previews/` | `<id>.png` (600×800 real screenshot), `<id>.webp` (store tile), `<id>-s.webp` (maker thumbnail). |
| `og/<id>.jpg`, `og-card.jpg`, `og-store.jpg` | WhatsApp/Facebook link-preview pictures (1200×630). |

Designs (31): christmas + 12 traditional Christmas cards (holynativity, madonna, holyfamily, wisemen, gloria, mothermary, holynight, bethlehem, church, wreath, santa, xmasnewyear), newyear, sankranti, birthday + 11 Happy Birthday cards (cake, confetti, gift, roses, jungle, golden, party, amma, nanna, blessing, bro), scratch, anniversary, thankyou, devotional.

The 11 Happy Birthday cards (2026-12-17) are GENERATED: edit `test/bday/gen.py` (texts, colours, how each opens), `test/bday/art.py` (drawn pictures), `test/bday/songs.py` (Happy Birthday arrangements) and run `python3 gen.py`. Screenshots: `python3 bday/shots.py BASE ids`.

## Card links
- Short form (used by the Maker, Orders and status page since 2026-12-17): `…/cards/<design>/?CODE`, e.g. `…/cards/birthday/?rr4zck`.
- Old forms keep working: `…/cards/<design>/?c=CODE`, `…/cards/?c=CODE`, `…/cards/?CODE`.

## Full screen
The viewer (`index.html`, so every design) asks for full screen when the receiver taps to open the card: hides the address bar on Android Chrome and in WhatsApp's in-app browser. iPhone Safari has no Fullscreen API for pages, so there the card stays in the normal browser view. Back button / swipe leaves full screen; the card does not force it again. `?fs=0` turns it off. Each design folder also has `manifest.webmanifest` (display: fullscreen, theme colour of the design; used only if someone adds the card to the home screen; the install banner is suppressed).

The 12 traditional Christmas cards are GENERATED: edit `test/xmas/gen.py` (texts, colours, verses), `test/xmas/art.py` (drawn pictures), `test/xmas/songs.py` (carols) in the Hark workspace and run `python3 gen.py`. Paintings live in `img/`; credits in `CREDITS.md`.

Per-card music flag: `public.cards.music` (boolean, default true). The Card Maker has a “Music” tick box (step 6); untick it for a ₹25 card without music. The viewer then plays no music and hides the music button. `?preview=ID&music=0` shows that too.
Demo cards: `?c=demo-<id>` (plus the original `?c=demo`, Christmas).

All music is synthesized in the browser with Web Audio (no recordings): Jingle Bells, Auld Lang Syne, Happy Birthday, Pachelbel's Canon, and the Christmas carols listed in CREDITS.md (all public domain), plus original melodies.

## Change prices, UPI ID or the WhatsApp number
Edit `whatsappNumber`, `priceBasic`, `priceVoice`, `upiId`, `upiName` at the top of `designs.js`. The store updates automatically.

## Add a new design
1. **designs.js** – add an entry to `DESIGNS`: `id` (lowercase, no spaces), `name`, `nameTe`, `emoji`, `tags` (any of Christmas / Festival / Birthday / Love / Thanks / Devotional; the store shows designs in the order of `DESIGNS`), `blurb`, `sampleMessage`, `greetWord`, `signWord`, `shareText`.
2. **d/ID.js** – copy a similar design file (e.g. `d/thankyou.js` for a simple tap-to-open card) and call `registerDesign('ID', {theme, fonts, css, html, song, init(api)})`:
   - `html` must contain elements with `data-f="to"`, `data-f="msg"`, `data-f="from"` (optional `data-f="toName"`); the viewer fills them.
   - `init(api)`: call `api.open()` when the receiver opens the card (starts music, shows the voice button). Use `api.canvas2d()` for background animation, `api.fit(box, msgEl, startSize)` to auto-shrink long messages, `api.sound()` / `api.noise()` for effects, `api.toggleVoice()` for a custom voice button. Return `{reveal}` (used by `?open=1`).
   - `song`: `{beat, gap, tracks:[{inst, vol, notes:[['C5',1],['R',1],[['C3','G3'],4]…]}]}`; instruments: bell, musicbox, pluck, marimba, flute, pad, drone. Only public-domain or original tunes.
   - Telugu text: use the font `"Noto Sans Telugu"` (already loaded).
3. Bump `assetVersion` in `designs.js`.
4. Make the pictures and design folders (in the Hark workspace): `cd /workspace/greeting-cards/test`, add the id to `previews.py`, run `python3 previews.py http://localhost:8765 ID` (with `python3 -m http.server 8765` running in `site/`), then `python3 build.py` (webp thumbnails, og pictures, `<id>/index.html`).
5. Add a demo row: `insert into public.cards(id,design,to_name,message,from_name) values ('demo-ID','ID','Friend','…','Your name');` (`test/demos.py`).
6. Push all changed files to GitHub (main branch). Test with `python3 test.py https://jhaasryan-maker.github.io/cards root ID`.

The database `design` column is plain text (no list of allowed values), so new ids need no database change.

## Data
Supabase table `public.cards`, storage bucket `voices` (see ACCOUNTS.md).

## Orders (added 2026-12-15)
Table `public.orders` (id = 6-char order code, token = secret uuid for the status page, design, sender_name, recipient_name, message, customer_whatsapp 91XXXXXXXXXX, amount 25|45, voice_path, utr 12 digits, status pending|approved|rejected, card_id, created_at, decided_at). A UTR can be used by only one non-rejected order.
- Customers: RPC `place_order(...)` returns the token; RPC `order_status(token)`; anon may insert (RLS: only status pending) but cannot read the table.
- Owner (jhaasryan@gmail.com only): select/update/delete via RLS; RPC `approve_order(id)` creates the card (music on for ₹45, off for ₹25, voice for ₹45) and returns the card id; `reject_order(id)`.
- Storage: anyone may upload to `voices/orders/YYYY-MM-DD/<18 hex>.<ext>` (3 MB, audio only); other paths owner-only.
- SQL: `test/orders/schema.sql` in the Hark workspace. End-to-end test: `python3 orders/e2e.py BASE` then `python3 orders/cleanup.py`.
- Note: UPI deep links to a personal UPI ID can be refused by some apps (GPay limits); the page also shows the QR and the UPI ID to pay manually.
