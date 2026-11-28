import { useState } from 'react'
import PawPrint from '../icons/PawPrint'

/**
 * MediaPreview — Renders project screenshots or internship/work documentation photos.
 * Shows a subtle placeholder badge when `isPlaceholder` is true and falls back gracefully
 * if a custom image file hasn't been added yet.
 */
export default function MediaPreview({
  src,
  alt,
  aspect = 'aspect-video',
  isPlaceholder = false,
  placeholderLabel = 'Preview Placeholder',
  viewPhotoLabel = 'View Photo',
  onClick,
  className = '',
}) {
  const [hasError, setHasError] = useState(false)

  const Wrapper = onClick ? 'button' : 'div'
  const wrapperProps = onClick
    ? {
        type: 'button',
        onClick,
        'aria-label': `${viewPhotoLabel}: ${alt}`,
      }
    : {}

  return (
    <Wrapper
      {...wrapperProps}
      className={`relative block w-full ${aspect} rounded-xl overflow-hidden bg-navy/90 dark:bg-dark-bg border border-accent/15 group/media text-left ${onClick ? 'cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-accent' : ''} ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover/media:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-navy/95 text-cream/80">
          <PawPrint size={28} className="text-accent mb-2 opacity-80" />
          <span className="font-heading text-sm font-semibold">{placeholderLabel}</span>
          {src && (
            <span className="text-[11px] font-mono text-slate-blue mt-1 break-all">
              {src}
            </span>
          )}
        </div>
      )}

      {isPlaceholder && (
        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-navy/85 text-cream border border-accent/40 backdrop-blur-xs pointer-events-none">
          {placeholderLabel}
        </span>
      )}

      {onClick && (
        <span className="
          absolute inset-0 flex items-center justify-center
          bg-navy/0 group-hover/media:bg-navy/35 transition-colors pointer-events-none
        ">
          <span className="opacity-0 group-hover/media:opacity-100 transition-opacity px-3 py-1 rounded-full bg-cream/95 text-navy text-xs font-semibold shadow">
            {viewPhotoLabel}
          </span>
        </span>
      )}
    </Wrapper>
  )
}
