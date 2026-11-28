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
import { LanguageProvider } from './context/LanguageContext'
import useDarkMode from './hooks/useDarkMode'
import usePawCursor from './hooks/usePawCursor'

/**
 * App — Root component that assembles all sections, theme, language provider,
 * paw cursor, and the CV modal window.
 */
export default function App() {
  const { isDark, toggle } = useDarkMode()
  const [cvOpen, setCvOpen] = useState(false)
  usePawCursor()

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-cream dark:bg-dark-bg transition-colors duration-300">
        <Navbar isDark={isDark} onToggle={toggle} onOpenCv={() => setCvOpen(true)} />
        <main>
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
