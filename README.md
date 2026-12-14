# Greeting cards

- `index.html` — card viewer. Open `https://jhaasryan-maker.github.io/cards/?c=CODE`.
- `maker.html` — Card Maker (owner only, email sign-in).
- `designs.js` — settings + list of designs. To add a design: add an entry to `DESIGNS`, then a matching `<template id="design-ID">` (and optional tune in `MUSIC`) in `index.html`.
- Data: Supabase table `public.cards`, storage bucket `voices`.
