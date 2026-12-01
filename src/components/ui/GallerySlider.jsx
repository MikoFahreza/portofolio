import { useRef, useState, useEffect, useCallback } from 'react'
import MediaPreview from './MediaPreview'

/**
 * GallerySlider — Horizontal slide/carousel viewer for work & internship documentation photos.
 * Supports Prev/Next buttons, touch swipe / trackpad horizontal scroll-snap, and dot indicators.
 */
export default function GallerySlider({
  items = [],
  placeholderLabel = 'Photo Placeholder',
  viewPhotoLabel = 'View Photo',
  prevLabel = 'Previous slide',
  nextLabel = 'Next slide',
  onSelectPhoto,
}) {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(items.length > 1)
  const [activeIndex, setActiveIndex] = useState(0)

  const syncScrollState = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanPrev(scrollLeft > 4)
    setCanNext(scrollLeft + clientWidth < scrollWidth - 4)

    const children = Array.from(el.children)
    if (children.length === 0) return
    let closest = 0
    let minDist = Infinity
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - scrollLeft)
      if (dist < minDist) {
        minDist = dist
        closest = idx
      }
    })
    setActiveIndex(closest)
  }, [])

  useEffect(() => {
    syncScrollState()
    const el = trackRef.current
    if (!el) return
    const observer = new ResizeObserver(syncScrollState)
    observer.observe(el)
    return () => observer.disconnect()
  }, [items.length, syncScrollState])

  const slideBy = (direction) => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.firstElementChild
    const step = firstCard ? firstCard.getBoundingClientRect().width + 16 : el.clientWidth * 0.8
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const scrollToIndex = (idx) => {
    const el = trackRef.current
    const target = el?.children[idx]
    if (!el || !target) return
    el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' })
  }

  if (!items.length) return null

  return (
    <div className="relative">
      {/* Slider track */}
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((photo, idx) => (
          <div
            key={`${photo.src}-${idx}`}
            className="w-[86%] sm:w-[calc(50%-0.5rem)] shrink-0 snap-start space-y-1.5"
          >
            <MediaPreview
              src={photo.src}
              alt={photo.caption}
              aspect="aspect-[4/3]"
              isPlaceholder={photo.isPlaceholder}
              placeholderLabel={placeholderLabel}
              viewPhotoLabel={viewPhotoLabel}
              onClick={() => onSelectPhoto?.(idx)}
            />
            <p className="text-xs text-muted text-center line-clamp-2 px-1">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Controls row: Prev / Dots / Counter / Next */}
      {(canPrev || canNext || items.length > 2) && (
        <div className="flex items-center justify-between gap-3 mt-3">
          {/* Dots */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                tabIndex={-1}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-5 bg-accent'
                    : 'w-2 bg-navy/20 dark:bg-cream/20 hover:bg-accent/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs font-heading font-semibold text-muted mr-1">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => slideBy(-1)}
              disabled={!canPrev}
              aria-label={prevLabel}
              className="w-8 h-8 rounded-full border border-accent/30 bg-cream dark:bg-dark-bg text-navy dark:text-cream flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              disabled={!canNext}
              aria-label={nextLabel}
              className="w-8 h-8 rounded-full border border-accent/30 bg-cream dark:bg-dark-bg text-navy dark:text-cream flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
