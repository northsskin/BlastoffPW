# Logo & share-image assets

The owner's supplied logo (navy rocket + water-spray + "BLAST OFF CLEANING")
is wired in. The original artwork was navy-on-white with **no transparency**,
so the following were generated from it and are what the site actually uses:

- **`logo.png`** — navy artwork, white background keyed out to transparent,
  trimmed. Used on **light** backgrounds (nav when scrolled, contact area).
- **`logo-light.png`** — the same shape recolored cloud-white. Used on **dark**
  backgrounds (nav over the hero, footer) so it doesn't vanish into the navy.
- **`og-image.png`** — 1200×630 social/share preview (white logo on navy),
  referenced by the Open Graph / Twitter tags in `index.html`.
- **`favicon.svg`** — crisp vector rocket icon (matches the brand mark).

`Logo.jsx` picks `logo.png` vs `logo-light.png` automatically via its `tone`
prop. If you want to regenerate these from a new source file, the original
upload was a navy-on-white PNG; re-run the keying with any white background
to transparent + recolor-to-white step.

Optional: add `/public/favicon.png` (a square raster crop) if you want a PNG
favicon in addition to the SVG.
