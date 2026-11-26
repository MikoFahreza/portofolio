/**
 * CatTail — Decorative cat tail SVG with wagging animation.
 */
export default function CatTail({ size = 60, className = '' }) {
  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 40 60"
      fill="none"
      className={`tail-wag ${className}`}
      aria-hidden="true"
    >
      <path
        d="M20 60 C20 40, 10 30, 15 15 C18 5, 25 0, 28 5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
