# Before / After job photos go here

Blast Off Cleaning does **not** use stock or stand-in photos. These files are
intentionally absent until real job photos are taken.

Add the real images at these exact paths (they're wired up in
`src/config/gallery.js`):

```
driveway-1-before.jpg   driveway-1-after.jpg
patio-1-before.jpg      patio-1-after.jpg
walkway-1-before.jpg    walkway-1-after.jpg
```

Tips:
- Shoot the **before** and **after** from the same spot/zoom so the slider lines up.
- Export ~1600px wide. A `.webp` copy alongside each `.jpg` lets you add a
  `<picture>` source for faster loads (see the comment in `BeforeAfterSlider.jsx`).

Until these exist, the slider shows a clearly-labeled "photo coming soon" frame —
never a fake image.
