import Reveal from './Reveal.jsx'

// ---------------------------------------------------------------------------
// Why Choose Us — "Why Blast Off". Four honest points. No fabricated history,
// stats, or reviews — this is a brand-new business. White background.
// ---------------------------------------------------------------------------

const POINTS = [
  {
    title: 'You talk to the person doing the work.',
    body: 'No call center, no subcontractors — just direct texts and calls with the person actually cleaning your property.',
  },
  {
    title: 'Pricing before we start.',
    body: 'You’ll know the price upfront. No surprise add-ons once the job is done.',
  },
  {
    title: 'Flexible scheduling.',
    body: 'Evening and weekend appointments built around your week, not ours.',
  },
  {
    title: 'We don’t leave until you’re happy.',
    body: 'If something’s not right, tell us before we pack up and we’ll fix it on the spot.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="section-pad bg-white">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="telemetry text-sm text-spray">Why Blast Off</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-h2">
            A new local business, run the right way.
          </h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal as="li" key={p.title} index={i} className="flex gap-4">
              <CheckMark />
              <div>
                <h3 className="text-h3">{p.title}</h3>
                <p className="mt-2 text-base text-slate-600">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function CheckMark() {
  return (
    <span
      aria-hidden="true"
      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cloud text-spray"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13l4 4L19 7" />
      </svg>
    </span>
  )
}
