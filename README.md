# Super Duper Summer Calendar ☀️

A printable, colorful summer calendar — June 22 to August 31. Built as a single
static site (no build step) so it deploys straight to GitHub Pages.

## What's in it

- **Work, Zumba/Dance, Events, Other** — color-coded categories
- Your recurring weekly schedule (work shifts, Zumba, Dance Fusion) is pre-filled
- All 26 events you gave me are pre-loaded by date
- Tap **+ add** on any day to add your own notes — saved in your browser
  (localStorage), so it's private to whatever device/browser you're using.
  It won't show up on your phone if you added it on your laptop.
- **Print** button gives a clean printable layout (controls and add buttons hide automatically)
- Responsive: 7-column grid on desktop, single scrolling list on mobile

## Files

- `index.html` — page structure
- `style.css` — all styling/theme
- `data.js` — your schedule + events (edit this file directly to change the built-in schedule)
- `app.js` — calendar rendering + the "add your own" logic

## Editing the built-in schedule or events

Open `data.js`. `RECURRING` is keyed by day of week (0=Sunday...6=Saturday).
`EVENTS` is keyed by date like `'2026-07-20'`. Add, remove, or edit entries
there directly — no build step, just save and refresh.

## Publish to GitHub Pages

You said it's been a while, so here's the full path from a brand-new repo:

1. Go to github.com → **New repository** → name it `summer-calendar` (public) → **Create repository** (don't add a README, you already have one).
2. In Terminal, from this folder:
   ```bash
   git init
   git add .
   git commit -m "Super duper summer calendar"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/summer-calendar.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source → Deploy from a branch → main → / (root) → Save**.
4. Give it a minute, then your site is live at:
   `https://YOUR-USERNAME.github.io/summer-calendar/`

## Notes

- No backend, no Firebase, no build tools — just three files. Cheap to host, easy to tweak.
- If you ever want cross-device synced edits like Literary Roads, that's a Firebase swap in `app.js` (just ask).
