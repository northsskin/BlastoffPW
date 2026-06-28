import { motion, useReducedMotion } from 'framer-motion'
import RocketMark from './RocketMark.jsx'
import Starfield from './Starfield.jsx'
import CTAButton from './CTAButton.jsx'
import { smsQuoteLink } from '../config/business.js'

// ---------------------------------------------------------------------------
// Hero — the signature moment. This is where the site spends its "boldness
// budget"; everywhere else stays quiet.
//
// Launch sequence (full motion):
//   1. Rocket sits at rest near the bottom of the hero.
//   2. After ~600ms it climbs up a gently curved path, drawing its water-spray
//      trail behind it via an SVG stroke-draw (stroke-dashoffset), with a few
//      droplet particles breaking off and fading.
//   3. As it exits the top, the centered trail fades out and the left-edge
//      scroll-progress bar fades in — the trail "settling" into functional UI.
//      (onLaunchComplete tells <App> to reveal <ScrollProgress>.)
//
// prefers-reduced-motion: no launch, no moving particles. Content fades in
// statically, a static rocket + faint trail sit in place, and the parent shows
// the scroll bar immediately.
// ---------------------------------------------------------------------------

// Trajectory is shared between the rocket and the trail path so they align.
// Coordinates are percentages of the hero box (viewBox 0 0 100 100).
const TRAIL_D = 'M50 96 C 49 72, 53 48, 50 26 C 48 12, 51 -4, 50 -20'

export default function Hero({ onLaunchComplete }) {
  const reduce = useReducedMotion()

  // Static fade-in for reduced motion; otherwise nothing (children animate).
  const contentInitial = reduce ? { opacity: 0 } : { opacity: 0, y: 16 }
  const contentAnimate = reduce ? { opacity: 1 } : { opacity: 1, y: 0 }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-900"
    >
      {/* Background: navy → deep-navy gradient (hero only) */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900 to-navy-700" />
      {/* Soft horizon glow at the bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 120%, rgba(74,144,217,0.35) 0%, rgba(74,144,217,0.08) 40%, transparent 70%)',
        }}
      />
      {/* Star-field texture */}
      <Starfield className="absolute inset-0 h-full w-full opacity-70" />

      {/* ---- Launch animation layer (rocket + trail + droplets) ---- */}
      <LaunchLayer reduce={reduce} onLaunchComplete={onLaunchComplete} />

      {/* ---- Hero content ---- */}
      <div className="container-x relative z-10 pt-24 pb-28 sm:pt-28">
        <div className="max-w-2xl">
          <motion.p
            className="telemetry text-ignition text-sm"
            initial={contentInitial}
            animate={contentAnimate}
            transition={{ duration: 0.5, delay: reduce ? 0 : 0.1 }}
          >
            Now Booking — Fall Season
          </motion.p>

          <motion.h1
            className="mt-4 text-[2.75rem] sm:text-6xl lg:text-h1 text-white"
            initial={contentInitial}
            animate={contentAnimate}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.2 }}
          >
            Liftoff for your driveway.
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-lg text-cloud/80 sm:text-xl"
            initial={contentInitial}
            animate={contentAnimate}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.32 }}
          >
            Blast Off Cleaning is a local pressure washing service for driveways, patios,
            decks, walkways, and fences. We bring the equipment — you bring the water spigot —
            and an hour later it looks brand new.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            initial={contentInitial}
            animate={contentAnimate}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.44 }}
          >
            <CTAButton href={smsQuoteLink()} className="text-lg">
              Get a Free Quote
            </CTAButton>
            <a
              href="#results"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 font-medium text-white/85 transition-colors hover:text-white"
            >
              See the difference
              <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// LaunchLayer — the rocket, its trail, and droplet particles.
// ---------------------------------------------------------------------------
function LaunchLayer({ reduce, onLaunchComplete }) {
  if (reduce) {
    // Static: a faint trail + a resting rocket, no movement, no particles.
    return (
      <div className="pointer-events-none absolute inset-0 z-[5]" aria-hidden="true">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d={TRAIL_D}
            fill="none"
            stroke="#4A90D9"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity="0.4"
          />
        </svg>
        <div className="absolute left-1/2 top-[60%] w-16 -translate-x-1/2 sm:w-20">
          <RocketMark className="w-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-[5]" aria-hidden="true">
      {/* Trail — drawn with stroke-dashoffset, normalized via pathLength=1.
          vector-effect keeps the stroke crisp under the non-uniform viewBox. */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path
          d={TRAIL_D}
          fill="none"
          stroke="#4A90D9"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          initial={{ strokeDashoffset: 1, strokeDasharray: 1, opacity: 0.85 }}
          animate={{ strokeDashoffset: [1, 0, 0], opacity: [0.85, 0.85, 0] }}
          transition={{
            strokeDashoffset: { duration: 1.9, delay: 0.6, ease: 'easeIn' },
            opacity: { duration: 2.8, delay: 0.6, times: [0, 0.75, 1] },
          }}
        />

        {/* Droplet particles breaking off the trail as the rocket climbs. */}
        {DROPLETS.map((d, i) => (
          <motion.circle
            key={i}
            r={d.r}
            fill="#4A90D9"
            initial={{ cx: d.cx, cy: d.cy, opacity: 0 }}
            animate={{
              cx: d.cx + d.dx,
              cy: d.cy + d.dy,
              opacity: [0, 0.8, 0],
              r: [d.r, d.r * 0.4],
            }}
            transition={{ duration: 1.1, delay: 0.7 + i * 0.16, ease: 'easeOut' }}
          />
        ))}
      </svg>

      {/* The rocket itself — climbs the same curve, then exits the top.
          onAnimationComplete hands off to the scroll-progress bar. */}
      <motion.div
        className="absolute w-16 -translate-x-1/2 -translate-y-1/2 sm:w-20"
        initial={{ left: '50%', top: '92%', opacity: 0, scale: 0.9, rotate: -3 }}
        animate={{
          left: ['50%', '50%', '53%', '49%', '50%'],
          top: ['92%', '88%', '46%', '8%', '-25%'],
          opacity: [0, 1, 1, 1, 0.4],
          scale: [0.9, 1, 1, 0.96, 0.9],
          rotate: [-3, -3, 5, 9, 12],
        }}
        transition={{
          duration: 2.6,
          delay: 0.2,
          times: [0, 0.23, 0.55, 0.85, 1],
          ease: [0.4, 0, 0.5, 1],
        }}
        onAnimationComplete={onLaunchComplete}
      >
        <RocketMark className="w-full drop-shadow-[0_4px_16px_rgba(74,144,217,0.45)]" />
      </motion.div>
    </div>
  )
}

// Droplet seeds in viewBox (0–100) coords, hugging the lower trail; each drifts
// out (dx/dy) and fades. Hand-picked for a natural breaking-off spray.
const DROPLETS = [
  { cx: 50, cy: 90, r: 1.1, dx: -4, dy: 6 },
  { cx: 51, cy: 80, r: 0.9, dx: 5, dy: 7 },
  { cx: 49, cy: 68, r: 1.0, dx: -5, dy: 5 },
  { cx: 52, cy: 56, r: 0.8, dx: 4, dy: 6 },
  { cx: 50, cy: 44, r: 0.9, dx: -4, dy: 5 },
  { cx: 51, cy: 32, r: 0.7, dx: 4, dy: 4 },
]
