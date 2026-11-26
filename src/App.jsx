import { useEffect } from 'react'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Tools from './components/sections/Tools'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'
import useDarkMode from './hooks/useDarkMode'
import usePawCursor from './hooks/usePawCursor'
import content from './data/content'

/**
 * App — Root component that assembles all sections.
 * Dark mode, paw cursor, and document title are initialized here.
 */
export default function App() {
  const { isDark, toggle } = useDarkMode()
  usePawCursor()

  useEffect(() => {
    if (content.meta?.siteTitle) {
      document.title = content.meta.siteTitle
    }
  }, [])

  return (
    <div className="min-h-screen bg-cream dark:bg-dark-bg transition-colors duration-300">
      <Navbar isDark={isDark} onToggle={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Tools />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
