import { useEffect } from 'react'

/**
 * ImageLightbox — Accessible modal for inspecting enlarged project previews
 * or sliding through work/internship documentation photos.
 * Accepts either `items` + `currentIndex` + `onChangeIndex` OR a single `item`.
 */
export default function ImageLightbox({
  item,
  items = [],
  currentIndex = 0,
  onChangeIndex,
  onClose,
  closeLabel = 'Close preview',
  prevLabel = 'Previous photo',
  nextLabel = 'Next photo',
}) {
  const activeItem = items.length > 0 ? items[currentIndex] : item
  const hasMultiple = items.length > 1

  const goPrev = () => {
    if (!hasMultiple || !onChangeIndex) return
    onChangeIndex((currentIndex - 1 + items.length) % items.length)
  }

  const goNext = () => {
    if (!hasMultiple || !onChangeIndex) return
    onChangeIndex((currentIndex + 1) % items.length)
  }

  useEffect(() => {
    if (!activeItem) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex?.((currentIndex - 1 + items.length) % items.length)
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex?.((currentIndex + 1) % items.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeItem, hasMultiple, currentIndex, items.length, onChangeIndex, onClose])

  if (!activeItem) return null

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-navy/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.caption || 'Media preview'}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full rounded-2xl bg-white dark:bg-dark-surface p-3 sm:p-4 shadow-2xl border border-accent/25"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-accent text-white font-bold shadow-lg flex items-center justify-center hover:bg-accent-dark transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
        >
          ✕
        </button>

        <div className="relative rounded-xl overflow-hidden bg-navy">
          <img
            src={activeItem.src}
            alt={activeItem.caption || 'Preview'}
            className="w-full max-h-[75vh] object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label={prevLabel}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy/75 hover:bg-accent text-white text-xl font-bold flex items-center justify-center shadow-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={nextLabel}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy/75 hover:bg-accent text-white text-xl font-bold flex items-center justify-center shadow-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                ›
              </button>
            </>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 px-1">
          <p className="font-body text-sm font-medium text-navy dark:text-cream">
            {activeItem.caption}
          </p>
          {hasMultiple && (
            <span className="text-xs font-heading font-semibold text-muted shrink-0">
              {currentIndex + 1} / {items.length}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
