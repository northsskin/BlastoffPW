// ---------------------------------------------------------------------------
// Starfield — faint, twinkling star texture for the hero background only.
// Fixed (deterministic) star positions so the layout is stable across renders.
// Twinkle is a CSS animation that prefers-reduced-motion disables globally.
// Decorative, so aria-hidden.
// ---------------------------------------------------------------------------

// [xPercent, yPercent, radius, twinkleDelaySeconds]
const STARS = [
  [6, 12, 1, 0], [14, 28, 0.7, 1.2], [22, 8, 1.2, 2.4], [31, 20, 0.6, 0.6],
  [38, 40, 1, 3], [44, 14, 0.8, 1.8], [52, 30, 1.1, 0.4], [59, 10, 0.7, 2.1],
  [66, 24, 1, 1.5], [73, 38, 0.6, 3.2], [80, 16, 1.2, 0.9], [87, 30, 0.8, 2.7],
  [93, 12, 1, 1.1], [9, 46, 0.7, 2.9], [18, 56, 1, 0.7], [27, 64, 0.6, 1.9],
  [36, 52, 0.9, 3.4], [48, 60, 1.1, 1.3], [57, 50, 0.7, 2.2], [69, 58, 1, 0.5],
  [78, 66, 0.8, 1.7], [85, 52, 0.6, 3.1], [91, 62, 1, 0.8], [3, 70, 0.9, 2.5],
  [12, 78, 0.7, 1.4], [40, 74, 1, 0.3], [63, 72, 0.8, 2.0], [75, 80, 0.6, 1.0],
  [96, 76, 1.1, 2.8], [50, 6, 0.6, 3.5],
]

export default function Starfield({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {STARS.map(([x, y, r, delay], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r * 0.12}
          fill="#FFFFFF"
          className="animate-twinkle"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </svg>
  )
}
