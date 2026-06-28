import { motion, useReducedMotion } from 'framer-motion'

// ---------------------------------------------------------------------------
// CTAButton — the primary ignition-orange call to action.
// Hover: scale 1.03 + soft orange glow. Click: brief press-down to 0.97.
// Renders as an <a> when `href` is given (sms:/tel: deep links), else <button>.
// Micro-interactions disabled under prefers-reduced-motion.
// ---------------------------------------------------------------------------

export default function CTAButton({
  href,
  children,
  variant = 'primary',
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion()

  const styles = {
    // Solid orange — the one warm accent, reserved for primary actions.
    primary:
      'bg-ignition text-navy-900 font-semibold shadow-glow hover:shadow-glow',
    // Ghost / text button on dark backgrounds.
    ghost:
      'bg-transparent text-white font-medium border border-white/30 hover:border-white/70',
    // Ghost on light backgrounds.
    'ghost-dark':
      'bg-transparent text-navy-900 font-medium border border-slate-200 hover:border-navy-900',
  }[variant]

  const interaction = reduce
    ? {}
    : { whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } }

  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base transition-shadow duration-200 ${styles} ${className}`

  const MotionTag = href ? motion.a : motion.button

  return (
    <MotionTag
      href={href}
      className={classes}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      {...interaction}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
