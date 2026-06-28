import { motion, useReducedMotion } from 'framer-motion'

// ---------------------------------------------------------------------------
// Reveal — scroll-triggered fade + 16px slide-up as elements enter view.
// Children can be staggered by ~80ms via the `index` prop.
// Under prefers-reduced-motion this becomes a no-op (content shows statically).
// ---------------------------------------------------------------------------

/**
 * @param {object} props
 * @param {number}  [props.index=0]   Stagger position (multiplied by 80ms).
 * @param {string}  [props.as='div']  Element/tag to render.
 * @param {string}  [props.className]
 */
export default function Reveal({ children, index = 0, as = 'div', className = '', ...rest }) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (reduce) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
