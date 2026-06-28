// ---------------------------------------------------------------------------
// BLAST OFF CLEANING — BUSINESS CONFIG
// ---------------------------------------------------------------------------
// This is the ONE place to edit business-specific values. Every component
// imports from here instead of hardcoding strings, so the owner never has to
// hunt through markup.
//
// The bracketed values below are intentional placeholders — they are the only
// acceptable placeholders in the whole project (per the brief). Replace the
// text inside the brackets (and remove the brackets) with the real values
// before launch. Do NOT add fake copy, reviews, or stats anywhere else.
// ---------------------------------------------------------------------------

// Owner's mobile number. Used for tel: links and as the destination for the
// SMS "Get a Quote" deep links. Keep it as digits + dashes; the helpers below
// strip it down to a dial-able format automatically.
export const PHONE_NUMBER = '[914-640-9773]'

// Town / region shown in the footer and weaved into the SMS pre-fill.
export const SERVICE_AREA = '[Scarsdale]'

// Social — handle (without the @) and a full URL.
export const INSTAGRAM_HANDLE = '[blastoffcleaning]'
export const FACEBOOK_URL = '[https://facebook.com/blastoffcleaning]'

// Formspree form ID for the contact form. Create a free form at
// https://formspree.io and paste the ID here (the part after /f/, e.g.
// "xayzwlke"). Until this is set, the form falls back to a friendly notice.
export const FORMSPREE_ENDPOINT = '[your-formspree-id]'

// Footer copyright year.
export const CURRENT_YEAR = '[2026]'

// ---------------------------------------------------------------------------
// Derived helpers — do not edit. These clean the values above into the exact
// formats the browser needs (a digits-only phone for sms:/tel:, an https
// Instagram URL, etc.) so the config can stay human-readable.
// ---------------------------------------------------------------------------

/** Strip everything except digits (and a leading +) for tel:/sms: links. */
export const phoneDigits = () => PHONE_NUMBER.replace(/[^\d+]/g, '')

/** Human-friendly phone for display, with brackets stripped if still present. */
export const phoneDisplay = () => PHONE_NUMBER.replace(/[[\]]/g, '')

/** Service area text with brackets stripped for display. */
export const serviceArea = () => SERVICE_AREA.replace(/[[\]]/g, '')

/** Copyright year with brackets stripped for display. */
export const currentYear = () => CURRENT_YEAR.replace(/[[\]]/g, '')

/** Instagram profile URL built from the handle. */
export const instagramUrl = () => {
  const handle = INSTAGRAM_HANDLE.replace(/[[\]@]/g, '')
  return `https://instagram.com/${handle}`
}

/** Facebook URL with brackets stripped. */
export const facebookUrl = () => FACEBOOK_URL.replace(/[[\]]/g, '')

/** Whether a real Formspree ID has been wired up yet. */
export const hasFormspree = () => !/[[\]]/.test(FORMSPREE_ENDPOINT) && FORMSPREE_ENDPOINT.length > 0

/** Full Formspree submit URL. */
export const formspreeUrl = () => `https://formspree.io/f/${FORMSPREE_ENDPOINT}`

/**
 * Build an sms: deep link with a pre-filled message. This is the primary
 * hero CTA — the business runs on texting, so the button opens the visitor's
 * messaging app addressed to the owner with the quote request already typed.
 *
 * Uses `?&body=` which is the cross-platform-friendly form (iOS historically
 * needed the `&`, Android handles `?body=`); both modern platforms accept it.
 */
export const smsQuoteLink = () => {
  const area = serviceArea()
  const body = `Hi, I'd like a quote for pressure washing at ${area ? area + ', ' : ''}my address: `
  return `sms:${phoneDigits()}?&body=${encodeURIComponent(body)}`
}

/** Plain tel: link for the "call instead" affordances. */
export const telLink = () => `tel:${phoneDigits()}`
