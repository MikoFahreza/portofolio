/**
 * PawDivider — A decorative section divider made of paw prints.
 * Alternates accent (orange) and slate-blue for visual interest.
 */
import PawPrint from './PawPrint'

const colors = ['text-accent', 'text-slate-blue', 'text-accent', 'text-slate-blue', 'text-accent']

export default function PawDivider({ count = 5, className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-6 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <PawPrint
          key={i}
          size={14}
          className={`${colors[i % colors.length]} opacity-30`}
          style={{ transform: `rotate(${(i % 2 === 0 ? -15 : 15)}deg)` }}
        />
      ))}
    </div>
  )
}
