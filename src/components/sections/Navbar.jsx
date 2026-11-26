import { useState } from 'react'
import CatLogo from '../icons/CatLogo'
import MoonCatToggle from '../icons/MoonCatToggle'
import content from '../../data/content'

/**
 * Navbar — Sticky navigation with cat logo, smooth-scroll links,
 * mobile hamburger, and dark mode toggle.
 */
export default function Navbar({ isDark, onToggle }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { nav } = content

  return (
    <nav className="sticky top-0 z-50 bg-cream/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-accent/15 dark:border-dark-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2 group no-underline">
            <CatLogo size={36} className="text-accent transition-transform group-hover:scale-110" />
            <span className="font-heading font-bold text-xl text-navy dark:text-cream">
              {nav.brand}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-navy-light dark:text-muted font-medium hover:text-accent dark:hover:text-accent transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
            <MoonCatToggle isDark={isDark} onToggle={onToggle} />
          </div>

          {/* Mobile menu button + dark mode */}
          <div className="flex items-center gap-2 md:hidden">
            <MoonCatToggle isDark={isDark} onToggle={onToggle} />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-accent/10 dark:border-dark-border">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-2 text-navy-light dark:text-muted font-medium hover:text-accent transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
