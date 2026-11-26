/**
 * PawPrint — small paw print SVG, used as bullet icon, divider element, etc.
 */
export default function PawPrint({ size = 16, className = '', color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      aria-hidden="true"
    >
      {/* Main pad */}
      <ellipse cx="12" cy="17" rx="5" ry="6" />
      {/* Toe pads */}
      <circle cx="6" cy="8" r="2.8" />
      <circle cx="12" cy="5" r="2.8" />
      <circle cx="18" cy="8" r="2.8" />
    </svg>
  )
}
