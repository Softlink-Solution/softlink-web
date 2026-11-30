import { useTheme } from './hooks/useTheme'
import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { CapabilitiesStrip } from './components/sections/CapabilitiesStrip'
import { About } from './components/sections/About'
import { Services } from './components/sections/Services'
import { Products } from './components/sections/Products'
import { Industries } from './components/sections/Industries'
import { WhySoftlink } from './components/sections/WhySoftlink'
import { TechEcosystem } from './components/sections/TechEcosystem'
import { Methodology } from './components/sections/Methodology'
import { Projects } from './components/sections/Projects'
import { Stats } from './components/sections/Stats'
import { Insights } from './components/sections/Insights'
import { Faq } from './components/sections/Faq'
import { Contact } from './components/sections/Contact'

export default function App() {
  useTheme()
  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <Hero />
        <CapabilitiesStrip />
        <About />
        <Services />
        <Products />
        <Industries />
        <WhySoftlink />
        <TechEcosystem />
        <Methodology />
        <Projects />
        <Stats />
        <Insights />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
