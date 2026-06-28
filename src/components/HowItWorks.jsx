import Reveal from './Reveal.jsx'

// ---------------------------------------------------------------------------
// How It Works — "The Launch Sequence". A genuinely sequential 3-step process,
// framed as a countdown (the numbering is a real ordered process, not decor).
// On a cloud-white background for section rhythm.
// ---------------------------------------------------------------------------

const STEPS = [
  {
    marker: 'T-Minus 3',
    title: 'Send a Photo, Get a Price.',
    body: 'Text a photo of the area and we’ll send back a flat price, usually within the hour. No in-person estimate needed for most jobs.',
  },
  {
    marker: 'T-Minus 2',
    title: 'We Show Up and Clean.',
    body: 'We bring the pressure washer, surface cleaner, and everything else. All we need from you is access to an outside spigot.',
  },
  {
    marker: 'Liftoff',
    title: 'You Get the Reveal.',
    body: 'Stains, moss, and grime are gone. We walk the area with you before we leave to make sure you’re happy.',
    isLiftoff: true,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-cloud">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="telemetry text-sm text-spray">The Process</p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-h2">Three steps to liftoff.</h2>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.marker} index={i} className="relative">
              <Step {...s} last={i === STEPS.length - 1} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Step({ marker, title, body, isLiftoff, last }) {
  return (
    <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-card">
      {/* Connector dash toward the next step on desktop */}
      {!last && (
        <span
          aria-hidden="true"
          className="absolute right-0 top-12 hidden h-px w-6 translate-x-full bg-slate-200 md:block"
        />
      )}
      <span
        className={`telemetry inline-block rounded-full px-3 py-1 text-xs font-medium ${
          isLiftoff ? 'bg-ignition text-navy-900' : 'bg-navy-900 text-cloud'
        }`}
      >
        {marker}
      </span>
      <h3 className="mt-5 text-h3">{title}</h3>
      <p className="mt-3 text-base text-slate-600">{body}</p>
    </div>
  )
}
