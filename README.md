# Shubham & Akshara: Velora wedding invitation

Live: https://akshara-shubham.pages.dev

- Client details (names, times, venue, RSVP number, song): `src/data/wedding.js`. Empty fields hide themselves.
- Scenes: `src/scenes/` · Pop-ups, countdown, music: `src/components/`
- Art: `public/art/`, made from `assets-src/` (kept locally) with `scripts/prepare-art.py`
- Link preview: `scripts/og.html` → `public/og-image.jpg`
- Run: `npm install && npm run dev`
- Deploy: `npm run build && npx wrangler pages deploy dist --project-name akshara-shubham --branch main`
