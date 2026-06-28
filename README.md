# Blast Off Cleaning

Single-page marketing site for **Blast Off Cleaning**, a local pressure washing
service. Built around the brand's rocket-meets-water concept: a rocket
"blasting off" with a water-spray trail instead of fire.

## Stack

- **React + Vite**
- **Tailwind CSS** — all colors/type mapped to named brand tokens in
  `tailwind.config.js` (no default Tailwind blue/gray anywhere)
- **Framer Motion** — hero launch sequence, scroll reveals, micro-interactions
- No backend. Contact form posts to **Formspree**; primary CTA is a real
  `sms:` deep link (the business runs on texting customers).

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Before launch — owner checklist

Everything business-specific lives in **`src/config/business.js`** (phone,
service area, socials, Formspree ID, year). Replace the bracketed placeholders
there. Then:

1. **Formspree** — create a free form at https://formspree.io and paste the ID
   into `FORMSPREE_ENDPOINT`. Until set, the contact form points people to text.
2. **Job photos** — add real before/after images under
   `public/assets/gallery/` (paths in `src/config/gallery.js`). No stock photos.
3. **Logo / share image** — see `public/README-logo.md` for `logo.png`,
   `favicon.png`, and the `og-image.png` social preview.

## Seeing a blank white page?

The app needs to be served by the dev server or a static host — it's a React
app, not a plain HTML file:

- Run **`npm install`** then **`npm run dev`** and open the printed
  `localhost` URL. Don't open `index.html` (or `dist/index.html`) directly
  with `file://` — browsers block ES-module scripts over `file://`, which
  shows a blank page.
- After `npm run build`, serve the `dist/` folder (e.g. `npm run preview`),
  don't double-click the file. The build uses relative asset paths
  (`base: './'`) so it also works when hosted from a sub-path.

## Design notes

- The hero is the one "bold" moment: a rocket launches on load, drawing its
  water-spray trail, which settles into the left-edge scroll-progress bar.
- Everything else stays restrained — scroll reveals, gentle card hovers.
- Fully respects `prefers-reduced-motion`, keyboard focus is styled in the
  ignition-orange accent, and color contrast targets WCAG AA.
- Mobile-first: most visitors arrive from a text or social post on a phone.
