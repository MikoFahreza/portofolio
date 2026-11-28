import { useState } from 'react'
import CatLogo from '../icons/CatLogo'
import MoonCatToggle from '../icons/MoonCatToggle'
import LanguageToggle from '../ui/LanguageToggle'
import { useLanguage } from '../../hooks/useLanguage'

/**
 * Navbar — Sticky navigation with cat logo, smooth-scroll links,
 * My CV modal trigger, EN/ID language switcher, mobile hamburger, and dark mode toggle.
 */
export default function Navbar({ isDark, onToggle, onOpenCv }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, setLang, content } = useLanguage()
  const { nav, ui } = content

  return (
    <nav className="sticky top-0 z-50 bg-cream/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-accent/15 dark:border-dark-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2 group no-underline shrink-0">
            <CatLogo size={36} className="text-accent transition-transform group-hover:scale-110" />
            <span className="font-heading font-bold text-xl text-navy dark:text-cream">
              {nav.brand}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-5">
            {nav.links.map((link) =>
              link.action === 'cv' ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={onOpenCv}
                  className="text-sm text-navy-light dark:text-muted font-medium hover:text-accent dark:hover:text-accent transition-colors bg-transparent border-0 p-0 cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-navy-light dark:text-muted font-medium hover:text-accent dark:hover:text-accent transition-colors no-underline"
                >
                  {link.label}
                </a>
              )
            )}
            <div className="flex items-center gap-2 pl-2 border-l border-accent/15 dark:border-dark-border">
              <LanguageToggle lang={lang} onSelect={setLang} label={ui.languageLabel} />
              <MoonCatToggle
                isDark={isDark}
                onToggle={onToggle}
                lightLabel={ui.switchToLight}
                darkLabel={ui.switchToDark}
              />
            </div>
          </div>

          {/* Mobile / Tablet controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle lang={lang} onSelect={setLang} label={ui.languageLabel} />
            <MoonCatToggle
              isDark={isDark}
              onToggle={onToggle}
              lightLabel={ui.switchToLight}
              darkLabel={ui.switchToDark}
            />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
              aria-label={ui.toggleMenu}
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
          <div className="lg:hidden pb-4 border-t border-accent/10 dark:border-dark-border">
            {nav.links.map((link) =>
              link.action === 'cv' ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenCv()
                  }}
                  className="block w-full text-left py-2 px-2 text-navy-light dark:text-muted font-medium hover:text-accent transition-colors bg-transparent border-0 cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 px-2 text-navy-light dark:text-muted font-medium hover:text-accent transition-colors no-underline"
                >
                  {link.label}
                </a>
              )
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
