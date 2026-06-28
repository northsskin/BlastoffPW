import { useState, useRef, useCallback } from 'react'

// ---------------------------------------------------------------------------
// BeforeAfterSlider — draggable comparison with a water-droplet divider handle.
// ---------------------------------------------------------------------------
// - Pointer drag (mouse + touch) and keyboard (arrow keys) both move the divide.
// - Exposed as an accessible role="slider" so keyboard users can compare too.
// - Real job photos are NOT in the repo yet (this business never uses stock or
//   fake before/afters). When an image path 404s, that half renders a clearly-
//   labeled "photo coming soon" frame instead of any stand-in image. Drop the
//   real files at the gallery.js paths and they appear automatically.
// ---------------------------------------------------------------------------

export default function BeforeAfterSlider({ pair }) {
  const [pos, setPos] = useState(50) // divider position, 0–100 (%)
  const trackRef = useRef(null)
  const dragging = useRef(false)

  const setFromClientX = useCallback((clientX) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, pct)))
  }, [])

  const onPointerDown = (e) => {
    dragging.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setFromClientX(e.clientX)
  }
  const onPointerMove = (e) => {
    if (!dragging.current) return
    setFromClientX(e.clientX)
  }
  const onPointerUp = (e) => {
    dragging.current = false
    e.currentTarget.releasePointerCapture?.(e.pointerId)
  }

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 4
    if (e.key === 'ArrowLeft') {
      setPos((p) => Math.max(0, p - step))
      e.preventDefault()
    } else if (e.key === 'ArrowRight') {
      setPos((p) => Math.min(100, p + step))
      e.preventDefault()
    } else if (e.key === 'Home') {
      setPos(0)
      e.preventDefault()
    } else if (e.key === 'End') {
      setPos(100)
      e.preventDefault()
    }
  }

  return (
    <figure className="m-0">
      <div
        ref={trackRef}
        className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl border border-slate-200 bg-cloud shadow-card"
        onPointerMove={onPointerMove}
      >
        {/* AFTER layer (underneath, full width) */}
        <CompareHalf side="after" pair={pair} />

        {/* BEFORE layer (on top, clipped to the divider position).
            clip-path keeps the image at full size and just hides the right
            portion, so it never squashes as the divider moves. */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          aria-hidden="true"
        >
          <CompareHalf side="before" pair={pair} />
        </div>

        {/* Corner labels */}
        <span className="telemetry pointer-events-none absolute left-3 top-3 z-20 rounded-md bg-navy-900/80 px-2 py-1 text-[0.65rem] font-medium text-white">
          Before
        </span>
        <span className="telemetry pointer-events-none absolute right-3 top-3 z-20 rounded-md bg-spray/90 px-2 py-1 text-[0.65rem] font-medium text-white">
          After
        </span>

        {/* Divider + droplet handle (the interactive slider) */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison: ${pair.label}. Use arrow keys to compare.`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% before`}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onKeyDown={onKeyDown}
          className="absolute inset-y-0 z-20 flex w-10 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center"
          style={{ left: `${pos}%` }}
        >
          {/* Vertical seam */}
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(11,31,58,0.15)]" />
          {/* Water-droplet handle */}
          <span className="relative flex h-11 w-11 items-center justify-center">
            <DropletHandle />
            <svg viewBox="0 0 24 24" className="absolute h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l-4 6 4 6 M15 6l4 6-4 6" />
            </svg>
          </span>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-slate-600">
        {pair.label} — drag the droplet to compare
      </figcaption>
    </figure>
  )
}

// The draggable handle, styled as a small water droplet (point-up teardrop)
// in spray-blue with a white ring — echoes the rocket's water-spray motif.
function DropletHandle() {
  return (
    <svg viewBox="0 0 44 44" className="h-11 w-11 drop-shadow-md" aria-hidden="true">
      <path
        d="M22 3 C 31 16, 38 23, 38 30 a 16 16 0 1 1 -32 0 C 6 23, 13 16, 22 3 Z"
        fill="#4A90D9"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
    </svg>
  )
}

function CompareHalf({ side, pair }) {
  const [errored, setErrored] = useState(false)
  const src = side === 'before' ? pair.before : pair.after

  if (errored) {
    return <PhotoComingSoon side={side} />
  }

  return (
    <img
      // Real photos pending — see gallery.js. To serve WebP, add a <picture>
      // with a .webp <source> alongside these .jpg paths once assets exist.
      src={src}
      alt={side === 'after' ? pair.alt : ''}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      className="absolute inset-0 h-full w-full object-cover"
      draggable="false"
    />
  )
}

function PhotoComingSoon({ side }) {
  const isBefore = side === 'before'
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 text-center ${
        isBefore ? 'bg-navy-900' : 'bg-navy-700'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-8 w-8 text-spray" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="11" r="2" />
        <path d="M21 16l-5-4-4 3-2-1.5L3 18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="telemetry px-4 text-[0.7rem] font-medium text-white/90">
        {isBefore ? 'Before' : 'After'} photo coming soon
      </p>
      <p className="px-6 text-xs text-cloud/60">Real job photos to be added before launch</p>
    </div>
  )
}
