import { useState, useEffect } from 'react'
import Logo from './Logo.jsx'
import CTAButton from './CTAButton.jsx'
import { smsQuoteLink } from '../config/business.js'

// ---------------------------------------------------------------------------
// Sticky top navigation.
// Logo (left) · section links (center/right) · "Get a Quote" CTA (sms link).
// Transparent over the dark hero, then solid white-with-shadow once scrolled.
// Collapses to an accessible disclosure menu on mobile.
// ---------------------------------------------------------------------------

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#results', label: 'Results' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const onLight = scrolled || open
  const linkColor = onLight ? 'text-slate-600 hover:text-navy-900' : 'text-white/80 hover:text-white'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        onLight ? 'bg-white/95 shadow-card backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between sm:h-20" aria-label="Primary">
        <a href="#top" className="shrink-0" aria-label="Blast Off Cleaning — back to top">
          <Logo tone={onLight ? 'dark' : 'light'} className="h-11 sm:h-12" />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`telemetry text-[0.8rem] font-medium transition-colors ${linkColor}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <CTAButton href={smsQuoteLink()} className="px-5 py-2.5 text-sm">
            Get a Quote
          </CTAButton>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Burger open={open} dark={onLight} />
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <ul className="container-x flex flex-col py-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-lg text-navy-900"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <CTAButton href={smsQuoteLink()} className="w-full" onClick={() => setOpen(false)}>
                Get a Quote
              </CTAButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

function Burger({ open, dark }) {
  const color = dark ? 'bg-navy-900' : 'bg-white'
  return (
    <span className="relative block h-5 w-6" aria-hidden="true">
      <span
        className={`absolute left-0 h-0.5 w-6 rounded transition-all duration-300 ${color} ${
          open ? 'top-2.5 rotate-45' : 'top-0.5'
        }`}
      />
      <span
        className={`absolute left-0 top-2.5 h-0.5 w-6 rounded transition-all duration-300 ${color} ${
          open ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <span
        className={`absolute left-0 h-0.5 w-6 rounded transition-all duration-300 ${color} ${
          open ? 'top-2.5 -rotate-45' : 'top-[1.125rem]'
        }`}
      />
    </span>
  )
}
