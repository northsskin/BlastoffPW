import RocketMark from './RocketMark.jsx'

// ---------------------------------------------------------------------------
// Logo — the full lockup: rocket mark + "BLAST OFF / CLEANING" wordmark.
// ---------------------------------------------------------------------------
// Built from the vector RocketMark plus the display typeface so it stays crisp
// and recolors for light (nav, on-cloud) and dark (hero, footer) backgrounds.
//
// To use the owner's exact supplied artwork instead, replace the markup here
// with: <img src="/logo.png" alt="Blast Off Cleaning" />
// ---------------------------------------------------------------------------

/**
 * @param {object} props
 * @param {'dark'|'light'} [props.tone='dark']  'dark' = navy text (light bg),
 *                                               'light' = white text (dark bg).
 * @param {string} [props.className]
 */
export default function Logo({ tone = 'dark', className = '' }) {
  const wordmark = tone === 'light' ? 'text-white' : 'text-navy-900'

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <RocketMark className="h-9 w-auto sm:h-10" title="Blast Off Cleaning" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-bold tracking-tightest sm:text-2xl ${wordmark}`}>
          BLAST OFF
        </span>
        <span className="telemetry mt-0.5 text-[0.6rem] font-medium text-spray">CLEANING</span>
      </span>
    </span>
  )
}
