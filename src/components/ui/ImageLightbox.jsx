import { useEffect } from 'react'

/**
 * ImageLightbox — Accessible modal for inspecting enlarged project previews
 * or work/internship activity documentation photos.
 */
export default function ImageLightbox({ item, onClose, closeLabel = 'Close preview' }) {
  useEffect(() => {
    if (!item) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || 'Media preview'}
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full rounded-2xl bg-white dark:bg-dark-surface p-3 sm:p-4 shadow-2xl border border-accent/25"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-accent text-white font-bold shadow-lg flex items-center justify-center hover:bg-accent-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
        >
          ✕
        </button>

        <div className="rounded-xl overflow-hidden bg-navy">
          <img
            src={item.src}
            alt={item.caption || 'Preview'}
            className="w-full max-h-[75vh] object-contain"
          />
        </div>

        {item.caption && (
          <p className="mt-3 text-center font-body text-sm font-medium text-navy dark:text-cream">
            {item.caption}
          </p>
        )}
      </div>
    </div>
  )
}
