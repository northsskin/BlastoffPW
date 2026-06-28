import Logo from './Logo.jsx'
import SocialIcons from './SocialIcons.jsx'
import { serviceArea, currentYear } from '../config/business.js'

// ---------------------------------------------------------------------------
// Footer — small logo lockup, service area, copyright, repeated social icons.
// Navy background to bookend the navy hero.
// ---------------------------------------------------------------------------

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-cloud">
      <div className="container-x flex flex-col items-center gap-6 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <Logo tone="light" className="h-20" />
          <p className="text-sm text-cloud/70">Serving {serviceArea()} and surrounding areas</p>
          <p className="text-sm text-cloud/50">© {currentYear()} Blast Off Cleaning</p>
        </div>

        <SocialIcons tone="light" />
      </div>
    </footer>
  )
}
