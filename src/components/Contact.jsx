import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SocialIcons from './SocialIcons.jsx'
import {
  hasFormspree,
  formspreeUrl,
  phoneDisplay,
  telLink,
} from '../config/business.js'

// ---------------------------------------------------------------------------
// Contact / Quote — "Ready for Liftoff?".
// Form: Name, Phone, Email (optional), Service Type, Notes, optional photo.
// Submits to Formspree via fetch (no page reload, no backend). If the
// Formspree ID hasn't been set in config yet, the form stays usable but points
// people to text instead, rather than silently failing.
// White background.
// ---------------------------------------------------------------------------

const SERVICE_TYPES = ['Driveway', 'Walkway', 'Patio', 'Deck', 'Fence', 'Trash Cans', 'Other']

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const configured = hasFormspree()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!configured) return // guarded below; nothing to post to yet

    const form = e.currentTarget
    setStatus('submitting')
    try {
      const res = await fetch(formspreeUrl(), {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Left: heading + text-instead affordance */}
          <Reveal>
            <p className="telemetry text-sm text-spray">Ready for Liftoff?</p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-h2">
              Get a free quote, usually within the hour.
            </h2>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-cloud p-6">
              <p className="text-base text-slate-600">
                Prefer to text?{' '}
                <a href={telLink()} className="telemetry font-medium text-navy-900 underline decoration-ignition decoration-2 underline-offset-4">
                  {phoneDisplay()}
                </a>{' '}
                — photos welcome.
              </p>
              <SocialIcons className="mt-5" tone="dark" />
            </div>
          </Reveal>

          {/* Right: the form */}
          <Reveal index={1}>
            {status === 'success' ? (
              <SuccessPanel onReset={() => setStatus('idle')} />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Name" htmlFor="name">
                    <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} />
                  </Field>
                  <Field label="Phone" htmlFor="phone">
                    <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
                  </Field>
                </div>

                <Field label="Email" htmlFor="email" optional>
                  <input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
                </Field>

                <Field label="Service Type" htmlFor="service">
                  <select id="service" name="service" required defaultValue="" className={`${inputClass} appearance-none bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10`} style={selectArrow}>
                    <option value="" disabled>
                      Choose a surface…
                    </option>
                    {SERVICE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Notes" htmlFor="notes" optional>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    placeholder="Size of the area, type of surface, anything we should know."
                    className={`${inputClass} resize-y`}
                  />
                </Field>

                <Field label="Photo of the area" htmlFor="photo" optional>
                  <input
                    id="photo"
                    name="photo"
                    type="file"
                    accept="image/*"
                    className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-navy-900 file:px-4 file:py-2.5 file:font-sans file:text-sm file:font-medium file:text-white hover:file:bg-navy-700"
                  />
                </Field>

                {!configured && (
                  <p className="rounded-lg border border-ignition/40 bg-ignition/5 p-3 text-sm text-slate-600">
                    Online form isn’t connected yet — add your Formspree ID in
                    <code className="mx-1 rounded bg-cloud px-1 font-mono text-xs">src/config/business.js</code>
                    to enable it. In the meantime, text us at{' '}
                    <a href={telLink()} className="font-medium text-navy-900 underline">
                      {phoneDisplay()}
                    </a>
                    .
                  </p>
                )}

                {status === 'error' && (
                  <p className="text-sm text-ignition" role="alert">
                    Something went wrong sending that. Please try again, or text us at {phoneDisplay()}.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!configured || status === 'submitting'}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-ignition px-6 py-4 text-lg font-semibold text-navy-900 shadow-glow transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none sm:w-auto"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send It'}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const inputClass =
  'block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-navy-900 placeholder:text-slate-600/60 focus:border-spray focus:outline-none'

// Inline chevron for the select, tinted spray-blue.
const selectArrow = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%234A90D9' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
}

function Field({ label, htmlFor, optional, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-navy-900">
        {label}
        {optional && <span className="ml-1.5 font-normal text-slate-600">(optional)</span>}
      </span>
      {children}
    </label>
  )
}

function SuccessPanel({ onReset }) {
  return (
    <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-slate-200 bg-cloud p-8" role="status">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ignition text-navy-900">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <h3 className="mt-4 text-h3">Got it — you’re in the queue.</h3>
      <p className="mt-2 text-base text-slate-600">
        Thanks for reaching out. We’ll text you back with a price, usually within the hour.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="telemetry mt-5 text-sm font-medium text-navy-900 underline decoration-ignition decoration-2 underline-offset-4"
      >
        Send another
      </button>
    </div>
  )
}
