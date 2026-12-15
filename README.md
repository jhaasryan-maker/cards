# Greeting cards

Live site: https://jhaasryan-maker.github.io/cards/

| Page | What it is |
|---|---|
| `store.html` | Public catalogue for customers: every design, sample button, prices, "Order on WhatsApp". |
| `index.html` | Card viewer. `?c=CODE` opens a card. `?preview=ID` shows a design with sample text (no database). |
| `<id>/index.html` | Same viewer, one folder per design, so the WhatsApp link preview shows that design's picture. **Generated – do not edit.** The Card Maker shares links like `…/cards/newyear/?c=CODE`. Old links `…/cards/?c=CODE` still work. |
| `maker.html` | Card Maker (owner only, email sign-in). |
| `designs.js` | Settings (prices, WhatsApp number) + the list of designs (names, Telugu names, categories, sample message). Shared by all pages. |
| `d/<id>.js` | One file per design: its look (CSS + HTML), animation, and music. The viewer loads only the file of the card being opened. |
| `previews/` | `<id>.png` (600×800 real screenshot), `<id>.webp` (store tile), `<id>-s.webp` (maker thumbnail). |
| `og/<id>.jpg`, `og-card.jpg`, `og-store.jpg` | WhatsApp/Facebook link-preview pictures (1200×630). |

Designs (20): christmas + 12 traditional Christmas cards (holynativity, madonna, holyfamily, wisemen, gloria, mothermary, holynight, bethlehem, church, wreath, santa, xmasnewyear), newyear, sankranti, birthday, scratch, anniversary, thankyou, devotional.

The 12 traditional Christmas cards are GENERATED: edit `test/xmas/gen.py` (texts, colours, verses), `test/xmas/art.py` (drawn pictures), `test/xmas/songs.py` (carols) in the Hark workspace and run `python3 gen.py`. Paintings live in `img/`; credits in `CREDITS.md`.

Per-card music flag: `public.cards.music` (boolean, default true). The Card Maker has a “Music” tick box (step 6); untick it for a ₹25 card without music. The viewer then plays no music and hides the music button. `?preview=ID&music=0` shows that too.
Demo cards: `?c=demo-<id>` (plus the original `?c=demo`, Christmas).

All music is synthesized in the browser with Web Audio (no recordings): Jingle Bells, Auld Lang Syne, Happy Birthday, Pachelbel's Canon, and the Christmas carols listed in CREDITS.md (all public domain), plus original melodies.

## Change prices or the WhatsApp number
Edit `whatsappNumber`, `priceBasic`, `priceVoice` at the top of `designs.js`. The store updates automatically.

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
