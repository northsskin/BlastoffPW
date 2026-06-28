import { useState, useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Results from './components/Results.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'

export default function App() {
  const reduce = useReducedMotion()

  // The hero rocket's trail "becomes" the scroll-progress bar: it appears once
  // the launch finishes. Under reduced motion there's no launch, so show it
  // right away.
  const [launched, setLaunched] = useState(reduce)

  // Safety net: if the reduced-motion preference resolves after mount, there's
  // no launch animation to fire onLaunchComplete, so reveal the bar directly.
  useEffect(() => {
    if (reduce) setLaunched(true)
  }, [reduce])

  return (
    <>
      {/* Skip link for keyboard / screen-reader users */}
      <a
        href="#contact"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to quote form
      </a>

      <ScrollProgress appeared={launched} />
      <Nav />

      <main>
        <Hero onLaunchComplete={() => setLaunched(true)} />
        <Services />
        <HowItWorks />
        <WhyChooseUs />
        <Results />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
