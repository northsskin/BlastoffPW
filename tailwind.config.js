/** @type {import('tailwindcss').Config} */

// Every color here maps to a named brand token from the design spec.
// Default Tailwind palettes (blue-500, gray-200, etc.) are intentionally NOT
// extended in — only these tokens should appear anywhere in the markup.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Replace (not extend) the color palette so stray default colors like
    // `text-gray-500` simply don't exist and can't sneak into the build.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      navy: {
        900: '#0B1F3A', // primary brand color (text, nav, buttons, headlines)
        700: '#16365C', // secondary navy for gradients / depth
      },
      spray: '#4A90D9', // water / motion accent (trail particles, icons, links)
      cloud: '#F6F8FB', // off-white background for alternating sections
      ignition: '#FF7A33', // the ONE warm accent — primary CTAs + tiny highlights
      slate: {
        600: '#5B6B7F', // body text on light backgrounds
        200: '#E2E8F0', // borders, dividers
      },
    },
    extend: {
      fontFamily: {
        // Display — Clash Display, H1/H2 only.
        display: ['"Clash Display"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Body — General Sans with Inter fallback.
        sans: ['"General Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Utility / telemetry — JetBrains Mono, short numeric/label bits only.
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        // Type scale from the spec (desktop). Mobile sizes handled with
        // responsive utilities at the call site.
        h1: ['4.5rem', { lineHeight: '1.05', fontWeight: '600' }],
        h2: ['2.75rem', { lineHeight: '1.1', fontWeight: '600' }],
        h3: ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        body: ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
        caption: ['0.875rem', { letterSpacing: '0.08em', lineHeight: '1.4' }],
      },
      letterSpacing: {
        tightest: '-0.02em', // display headlines
        widecaption: '0.08em', // mono caption labels
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 31, 58, 0.04), 0 8px 24px -12px rgba(11, 31, 58, 0.18)',
        'card-hover': '0 2px 4px rgba(11, 31, 58, 0.06), 0 18px 40px -16px rgba(11, 31, 58, 0.28)',
        glow: '0 8px 30px -6px rgba(255, 122, 51, 0.5)',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        twinkle: 'twinkle 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
