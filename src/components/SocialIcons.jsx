import { instagramUrl, facebookUrl, INSTAGRAM_HANDLE, FACEBOOK_URL } from '../config/business.js'

// ---------------------------------------------------------------------------
// Small Instagram + Facebook links, built from the config values. Links are
// only rendered when the corresponding config value has been filled in (no
// dead links pointing at placeholder text).
// ---------------------------------------------------------------------------

const isPlaceholder = (v) => /[[\]]/.test(v)

export default function SocialIcons({ tone = 'dark', className = '' }) {
  const hoverBg =
    tone === 'light'
      ? 'border-white/20 text-white/80 hover:border-white hover:text-white'
      : 'border-slate-200 text-slate-600 hover:border-navy-900 hover:text-navy-900'

  const showInsta = !isPlaceholder(INSTAGRAM_HANDLE)
  const showFb = !isPlaceholder(FACEBOOK_URL)

  // If both are still placeholders, render nothing rather than dead links.
  if (!showInsta && !showFb) return null

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {showInsta && (
        <li>
          <a
            href={instagramUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Blast Off Cleaning on Instagram"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${hoverBg}`}
          >
            <InstagramGlyph />
          </a>
        </li>
      )}
      {showFb && (
        <li>
          <a
            href={facebookUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Blast Off Cleaning on Facebook"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${hoverBg}`}
          >
            <FacebookGlyph />
          </a>
        </li>
      )}
    </ul>
  )
}

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M14 9h3l.4-3H14V4.2c0-.8.2-1.4 1.4-1.4H17V.1C16.6.1 15.6 0 14.5 0 12 0 10.4 1.5 10.4 4v2H7.5v3h2.9v9H14V9z" />
    </svg>
  )
}
