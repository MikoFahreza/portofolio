/**
 * CatLogo — Minimalist cat head silhouette with blinking eyes.
 * Two triangle ears + circle head + two blinking eyes.
 */
export default function CatLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left ear */}
      <polygon points="8,22 16,4 22,20" fill="currentColor" />
      {/* Right ear */}
      <polygon points="40,22 32,4 26,20" fill="currentColor" />
      {/* Head */}
      <circle cx="24" cy="28" r="16" fill="currentColor" />
      {/* Left eye */}
      <ellipse
        cx="18"
        cy="26"
        rx="2.5"
        ry="3"
        fill="var(--color-cream, #FAF6F1)"
        className="cat-eye-blink"
      />
      {/* Right eye */}
      <ellipse
        cx="30"
        cy="26"
        rx="2.5"
        ry="3"
        fill="var(--color-cream, #FAF6F1)"
        className="cat-eye-blink"
        style={{ animationDelay: '0.1s' }}
      />
      {/* Nose */}
      <polygon
        points="24,31 22,33 26,33"
        fill="var(--color-accent, #E8864A)"
      />
    </svg>
  )
}
