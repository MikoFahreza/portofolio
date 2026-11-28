/**
 * MoonCatToggle — Dark mode toggle shaped like a moon with cat ears.
 */
export default function MoonCatToggle({
  isDark,
  onToggle,
  lightLabel = 'Switch to light mode',
  darkLabel = 'Switch to dark mode',
}) {
  return (
    <button
      onClick={onToggle}
      className="relative p-2 rounded-full transition-colors hover:bg-accent/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
      aria-label={isDark ? lightLabel : darkLabel}
    >
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        {isDark ? (
          <>
            {/* Sun icon */}
            <circle cx="16" cy="16" r="6" fill="var(--color-accent, #E8864A)" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="16"
                y1="4"
                x2="16"
                y2="7"
                stroke="var(--color-accent, #E8864A)"
                strokeWidth="2"
                strokeLinecap="round"
                transform={`rotate(${deg} 16 16)`}
              />
            ))}
          </>
        ) : (
          <>
            {/* Moon with cat ears */}
            <polygon points="9,14 12,5 15,13" fill="var(--color-navy, #1B2D45)" />
            <polygon points="19,10 24,3 25,11" fill="var(--color-navy, #1B2D45)" />
            <path
              d="M16 6 A10 10 0 1 0 26 20 A7 7 0 1 1 16 6Z"
              fill="var(--color-navy, #1B2D45)"
            />
          </>
        )}
      </svg>
    </button>
  )
}
