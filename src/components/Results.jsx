import { useState } from 'react'
import Reveal from './Reveal.jsx'
import BeforeAfterSlider from './BeforeAfterSlider.jsx'
import { GALLERY } from '../config/gallery.js'

// ---------------------------------------------------------------------------
// Results — "See It For Yourself". Before & after comparison sliders, wired to
// the 3 image-pair slots in gallery.js. Cloud-white background.
// One slider is featured; the others select in via small tabs so we don't
// stack three heavy comparisons on mobile.
// ---------------------------------------------------------------------------

export default function Results() {
  const [active, setActive] = useState(0)
  const pair = GALLERY[active]

  return (
    <section id="results" className="section-pad bg-cloud">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="telemetry text-sm text-spray">See It For Yourself</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-h2">Before &amp; after.</h2>
        </Reveal>

        <Reveal className="mt-10">
          {/* Tabs to switch between the wired-up gallery slots */}
          <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Choose a before and after example">
            {GALLERY.map((g, i) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`telemetry rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  active === i
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-navy-900'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="mx-auto max-w-3xl">
            <BeforeAfterSlider key={pair.id} pair={pair} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
