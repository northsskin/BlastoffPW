// ---------------------------------------------------------------------------
// Line icons for the "What We Clean" cards. Stroke-based (not photos), drawn on
// a 24x24 grid, inheriting `currentColor` so the card controls the tint
// (spray-blue per the spec). Decorative — labelled by the card heading.
// ---------------------------------------------------------------------------

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export function DrivewayIcon(props) {
  // A driveway receding toward a garage, with dashed center markings.
  return (
    <svg {...base} {...props}>
      <path d="M8 21 L4 21 L9 4 L15 4 L20 21 L16 21" />
      <path d="M8 21 L16 21" />
      <path d="M12 7 L12 9 M12 12 L12 14 M12 17 L12 19" />
    </svg>
  )
}

export function WalkwayIcon(props) {
  // Stepping stones / steps leading up.
  return (
    <svg {...base} {...props}>
      <path d="M3 20 L9 20 L9 16 L13 16 L13 12 L17 12 L17 8 L21 8" />
      <path d="M3 20 L3 17" />
      <path d="M21 8 L21 5" />
    </svg>
  )
}

export function PatioIcon(props) {
  // Paver tiles with an umbrella, the "sit outside" surface.
  return (
    <svg {...base} {...props}>
      <rect x="3" y="13" width="18" height="8" rx="1" />
      <path d="M9 13 L9 21 M15 13 L15 21 M3 17 L21 17" />
      <path d="M12 13 L12 4" />
      <path d="M6 8 C 8 4, 16 4, 18 8 Z" />
    </svg>
  )
}

export function DeckIcon(props) {
  // Wood deck planks with a railing.
  return (
    <svg {...base} {...props}>
      <path d="M3 21 L3 14 L21 14 L21 21" />
      <path d="M3 17.5 L21 17.5" />
      <path d="M3 14 L3 6 M21 14 L21 6 M3 6 L21 6" />
      <path d="M8 6 L8 14 M13 6 L13 14 M18 6 L18 14" />
    </svg>
  )
}

export function FenceIcon(props) {
  // Picket fence panels.
  return (
    <svg {...base} {...props}>
      <path d="M5 21 L5 8 L7 5 L9 8 L9 21" />
      <path d="M15 21 L15 8 L17 5 L19 8 L19 21" />
      <path d="M3 11 L21 11 M3 15 L21 15" />
    </svg>
  )
}

export function TrashCanIcon(props) {
  // A wheeled bin / trash can.
  return (
    <svg {...base} {...props}>
      <path d="M6 7 L18 7 L17 21 L7 21 Z" />
      <path d="M4 7 L20 7" />
      <path d="M9 7 L9 4 L15 4 L15 7" />
      <path d="M10 11 L10 17 M14 11 L14 17" />
    </svg>
  )
}
