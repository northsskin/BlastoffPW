import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'

// ---------------------------------------------------------------------------
// ScrollProgress — the rocket's water-trail, settled into functional UI.
// ---------------------------------------------------------------------------
// A thin vertical bar fixed to the LEFT edge of the viewport. As the hero
// rocket exits the top of the screen, its trail "becomes" this line; it then
// fills with ignition-orange from top to bottom as the user scrolls.
//
// - With motion: a spring-smoothed fill that tracks scroll progress.
// - With prefers-reduced-motion: still fills (it's a useful indicator), just
//   without the spring easing — it tracks scroll directly.
//
// `appeared` gates the fade-in so the bar arrives right as the hero rocket
// leaves, tying the animation to the UI element instead of popping in cold.
// ---------------------------------------------------------------------------

export default function ScrollProgress({ appeared = true }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()

  // Spring the fill for a fluid feel; skip the spring under reduced motion.
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })
  const scaleY = reduce ? scrollYProgress : smoothed

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 h-screen w-[3px] sm:w-1"
    >
      {/* Faint track so the trail line reads even before you scroll */}
      <div className="absolute inset-0 bg-spray/15" />
      {/* The fill — origin at top so it grows downward like a draining trail */}
      <motion.div
        className="absolute inset-x-0 top-0 h-full origin-top bg-ignition shadow-glow"
        style={{ scaleY }}
        initial={false}
        animate={{ opacity: appeared ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
    </div>
  )
}
