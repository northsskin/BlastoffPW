// ---------------------------------------------------------------------------
// Logo — the owner's real lockup (rocket + water-spray + "BLAST OFF CLEANING").
// ---------------------------------------------------------------------------
// The supplied artwork is navy-on-white with no transparency, so two keyed,
// trimmed variants are generated into /public:
//   • logo.png       — navy artwork, transparent bg  → use on LIGHT backgrounds
//   • logo-light.png — recolored cloud-white          → use on DARK backgrounds
// Pick the variant by `tone` so the mark never disappears into its background.
//
// (The animated hero rocket uses the vector RocketMark; this static lockup is
// the brand signature in the nav and footer.)
// ---------------------------------------------------------------------------

/**
 * @param {object} props
 * @param {'dark'|'light'} [props.tone='dark']  'dark' = navy logo (light bg),
 *                                               'light' = white logo (dark bg).
 * @param {string} [props.className]  Sizing utilities (set a height; width auto).
 */
export default function Logo({ tone = 'dark', className = 'h-12' }) {
  const src = tone === 'light' ? '/logo-light.png' : '/logo.png'
  return (
    <img
      src={src}
      alt="Blast Off Cleaning"
      width={560}
      height={520}
      className={`w-auto ${className}`}
    />
  )
}
