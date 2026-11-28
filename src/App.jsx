import { useState } from 'react'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Tools from './components/sections/Tools'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'
import ResumeModal from './components/ui/ResumeModal'
import AmbientBackground from './components/ui/AmbientBackground'
import { LanguageProvider } from './context/LanguageContext'
import useDarkMode from './hooks/useDarkMode'
import usePawCursor from './hooks/usePawCursor'

/**
 * App — Root component that assembles the ambient backdrop, all sections,
 * theme, language provider, paw cursor, and the CV modal window.
 */
export default function App() {
  const { isDark, toggle } = useDarkMode()
  const [cvOpen, setCvOpen] = useState(false)
  usePawCursor()

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-cream dark:bg-dark-bg transition-colors duration-300">
        <AmbientBackground />
        <Navbar isDark={isDark} onToggle={toggle} onOpenCv={() => setCvOpen(true)} />
        <main className="relative z-10">
          <Hero onOpenCv={() => setCvOpen(true)} />
          <About />
          <Skills />
          <Tools />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <ResumeModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
      </div>
    </LanguageProvider>
  )
}
