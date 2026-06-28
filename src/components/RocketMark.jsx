// ---------------------------------------------------------------------------
// RocketMark — the brand's core symbol, rebuilt as a crisp inline SVG.
// ---------------------------------------------------------------------------
// This is a navy rocket whose exhaust is a WATER SPRAY (spray-blue droplets)
// instead of fire/smoke — the literal "Blast Off" pun. It's an inline SVG so
// it stays sharp at any size, recolors with tokens, and can be animated for
// the hero launch sequence.
//
// NOTE: the owner's real logo lockup PNG goes at /public/logo.png. This vector
// mark drives the favicon, the hero animation, and the nav/footer wordmark so
// the whole brand language is consistent; swap to the PNG in <Logo> if the
// owner prefers their exact file.
// ---------------------------------------------------------------------------

/**
 * @param {object} props
 * @param {boolean} [props.showSpray=true]  Render the water-spray exhaust.
 * @param {string}  [props.className]
 * @param {string}  [props.title]           Accessible title; omit for decorative.
 */
export default function RocketMark({ showSpray = true, className = '', title }) {
  return (
    <svg
      viewBox="0 0 120 170"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}

      {/* Fins */}
      <path d="M41 86 L23 116 L41 104 Z" fill="#16365C" />
      <path d="M79 86 L97 116 L79 104 Z" fill="#16365C" />

      {/* Body — a rounded bullet, nose at top */}
      <path
        d="M60 6
           C 74 24, 80 50, 80 80
           L 80 96
           C 80 105, 72 112, 60 112
           C 48 112, 40 105, 40 96
           L 40 80
           C 40 50, 46 24, 60 6 Z"
        fill="#0B1F3A"
      />

      {/* Subtle lighter seam down the body for a little dimension */}
      <path
        d="M60 10 C 70 26, 74 52, 74 82 L 74 96"
        fill="none"
        stroke="#16365C"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Porthole window — water-blue glass with white ring */}
      <circle cx="60" cy="58" r="14" fill="#FFFFFF" />
      <circle cx="60" cy="58" r="10" fill="#4A90D9" />
      <circle cx="56" cy="54" r="3.2" fill="#FFFFFF" opacity="0.85" />

      {/* Nose tip highlight */}
      <path d="M60 6 C 66 14, 69 26, 70 40" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />

      {/* Water-spray exhaust — droplets fanning out below the body */}
      {showSpray && (
        <g fill="#4A90D9">
          <Droplet x={60} y={124} s={1.25} />
          <Droplet x={46} y={132} s={0.85} opacity={0.85} />
          <Droplet x={74} y={132} s={0.85} opacity={0.85} />
          <Droplet x={54} y={146} s={0.7} opacity={0.65} />
          <Droplet x={68} y={146} s={0.7} opacity={0.65} />
          <Droplet x={60} y={158} s={0.55} opacity={0.45} />
        </g>
      )}
    </svg>
  )
}

/** A single teardrop, point-up, centered at (x, y), scaled by `s`. */
function Droplet({ x, y, s = 1, opacity = 1 }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -9 C 5 -2, 6 3, 0 8 C -6 3, -5 -2, 0 -9 Z"
      opacity={opacity}
    />
  )
}
