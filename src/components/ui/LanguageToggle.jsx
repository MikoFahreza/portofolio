/**
 * LanguageToggle — Segmented EN / ID language switcher pill.
 */
export default function LanguageToggle({ lang, onSelect, label = 'Switch language' }) {
  return (
    <div
      className="inline-flex items-center rounded-full p-0.5 bg-navy/8 dark:bg-dark-surface border border-accent/20"
      role="group"
      aria-label={label}
    >
      {['en', 'id'].map((code) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => onSelect(code)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full text-xs font-heading font-bold uppercase tracking-wide transition-colors cursor-pointer ${
              active
                ? 'bg-accent text-white shadow-xs'
                : 'text-navy-light dark:text-muted hover:text-accent dark:hover:text-cream'
            }`}
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}
