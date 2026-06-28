// ---------------------------------------------------------------------------
// BEFORE / AFTER GALLERY
// ---------------------------------------------------------------------------
// The Results slider reads from this array. Three slots are wired up and ready.
//
// IMPORTANT — REAL PHOTOS NEEDED BEFORE LAUNCH:
// Blast Off Cleaning does NOT use stock or stand-in photos. The image files
// referenced below are intentionally absent from the repo. Drop the real job
// photos at the paths shown (place them under /public/assets/gallery/) and
// they will appear automatically. Recommended: same framing/zoom for the
// before and after of each pair, exported as .jpg (or .webp) ~1600px wide.
//
// Until the files exist, the slider renders a clearly-labeled "photo coming
// soon" placeholder frame — never a fake image.
// ---------------------------------------------------------------------------

export const GALLERY = [
  {
    id: 'driveway-1',
    label: 'Driveway',
    before: '/assets/gallery/driveway-1-before.jpg',
    after: '/assets/gallery/driveway-1-after.jpg',
    alt: 'A concrete driveway before and after pressure washing.',
  },
  {
    id: 'patio-1',
    label: 'Patio',
    before: '/assets/gallery/patio-1-before.jpg',
    after: '/assets/gallery/patio-1-after.jpg',
    alt: 'A back patio before and after pressure washing.',
  },
  {
    id: 'walkway-1',
    label: 'Walkway',
    before: '/assets/gallery/walkway-1-before.jpg',
    after: '/assets/gallery/walkway-1-after.jpg',
    alt: 'A front walkway before and after pressure washing.',
  },
]
