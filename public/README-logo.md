# Logo & share-image assets

The brand language is driven by a vector rocket mark (see
`src/components/RocketMark.jsx`), so the site renders crisply with no raster
logo required. To use the owner's exact supplied artwork instead:

- **`/public/logo.png`** — full lockup (rocket + "BLAST OFF / CLEANING"). Once
  added, swap the markup in `src/components/Logo.jsx` for
  `<img src="/logo.png" alt="Blast Off Cleaning" />`.
- **`/public/favicon.png`** — optional square, icon-only crop of the rocket for
  browsers that prefer a raster favicon. An SVG favicon
  (`/public/favicon.svg`, generated from the same mark) already ships.
- **`/public/og-image.png`** — 1200×630 share image (rocket on navy + wordmark)
  for text-message / social previews. Referenced from the Open Graph tags in
  `index.html`; add the file before launch so previews render.
