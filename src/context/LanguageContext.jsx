import { useState, useEffect } from 'react'
import { getContent } from '../data/content'
import { LanguageContext } from '../hooks/useLanguage'

/**
 * LanguageProvider — Manages 'en' / 'id' page language state,
 * persists user preference to localStorage, and syncs <html lang> and document.title.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const stored = localStorage.getItem('portfolio-lang')
    return stored === 'id' || stored === 'en' ? stored : 'en'
  })

  const content = getContent(lang)

  useEffect(() => {
    localStorage.setItem('portfolio-lang', lang)
    document.documentElement.lang = lang
    if (content?.meta?.siteTitle) {
      document.title = content.meta.siteTitle
    }
  }, [lang, content?.meta?.siteTitle])

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'id' : 'en'))

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, content }}>
      {children}
    </LanguageContext.Provider>
  )
}
