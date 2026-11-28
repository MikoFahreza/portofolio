import CatTail from '../icons/CatTail'
import PawPrint from '../icons/PawPrint'
import { useLanguage } from '../../hooks/useLanguage'

/**
 * Footer — Cat tail silhouette, paw prints, and localized closing greeting.
 */
export default function Footer() {
  const { content } = useLanguage()
  const { footer } = content

  return (
    <footer className="relative z-10 pt-12 pb-8 text-center overflow-hidden bg-navy dark:bg-dark-surface text-cream">
      {/* Decorative top paw prints */}
      <div className="flex justify-center gap-4 mb-6" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <PawPrint
            key={i}
            size={12}
            className="text-accent opacity-30"
          />
        ))}
      </div>

      {/* Cat tail */}
      <div className="flex justify-center mb-4" aria-hidden="true">
        <CatTail size={40} className="text-accent opacity-60" />
      </div>

      <p className="font-heading text-lg font-semibold text-accent mb-2">
        {footer.text}
      </p>
      <p className="font-body text-sm text-cream/60">
        {footer.copyright}
      </p>
    </footer>
  )
}
