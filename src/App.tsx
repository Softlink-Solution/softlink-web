import { useEffect } from 'react'
import { useTheme } from './hooks/useTheme'
import { useMediaQuery } from './hooks/useMediaQuery'
import { initSectionTransitions, initWhyAnimations } from './lib/section-transitions'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { MobileFooter } from './components/mobile/MobileFooter'
import { Hero } from './components/sections/Hero'
import { CapabilitiesStrip } from './components/sections/CapabilitiesStrip'
import { About } from './components/sections/About'
import { Services } from './components/sections/Services'
import { Products } from './components/sections/Products'
import { Industries } from './components/sections/Industries'
import { WhySoftlink } from './components/sections/WhySoftlink'
import { Methodology } from './components/sections/Methodology'
import { Insights } from './components/sections/Insights'
import { Faq } from './components/sections/Faq'
import { Contact } from './components/sections/Contact'
import { MobileHome } from './components/mobile/MobileHome'
import { AppErrorBoundary } from './components/AppErrorBoundary'

export default function App() {
  useTheme()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // scroll-linked section transitions (GSAP ScrollTrigger); re-init on breakpoint change
  useEffect(() => {
    if (reduceMotion) return
    const cleanup = initSectionTransitions(isMobile)
    const cleanupWhy = initWhyAnimations()
    return () => {
      cleanup()
      cleanupWhy()
    }
  }, [isMobile, reduceMotion])

  return (
    <AppErrorBoundary>
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        {/* Dedicated mobile UI below md; desktop UI at md and up */}
        {isMobile ? (
          <MobileHome />
        ) : (
          <>
            <Hero />
            <CapabilitiesStrip />
            <About />
            <Services />
            <Products />
            <Industries />
            <WhySoftlink />
            <Methodology />
            <Insights />
            <Faq />
            <Contact />
          </>
        )}
      </main>
      {isMobile ? <MobileFooter /> : <Footer />}
    </div>
    </AppErrorBoundary>
  )
}
