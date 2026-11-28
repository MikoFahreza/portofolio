import PawPrint from '../icons/PawPrint'
import CatLogo from '../icons/CatLogo'
import CatTail from '../icons/CatTail'

/**
 * SectionDecor — Data-driven decorative background presets per section so every
 * scrolled section feels as lively and cohesive as the Hero.
 */
const PRESETS = {
  about: {
    blobs: [
      'top-4 -right-12 w-56 h-56 bg-accent/12 float-slow',
      'bottom-6 -left-10 w-52 h-52 bg-slate-blue/12 float-medium',
    ],
    paws: [
      { size: 42, className: 'top-[10%] left-[5%] text-accent opacity-14 rotate-[-20deg] float-slow' },
      { size: 26, className: 'top-[16%] right-[8%] text-slate-blue opacity-14 rotate-[25deg] float-medium' },
      { size: 34, className: 'top-[52%] right-[5%] text-accent opacity-12 rotate-[-12deg] float-fast' },
      { size: 48, className: 'bottom-[12%] left-[7%] text-slate-blue opacity-12 rotate-[28deg] float-slow' },
      { size: 22, className: 'bottom-[18%] right-[16%] text-accent opacity-12 rotate-[-30deg] float-medium' },
    ],
    rings: [
      'top-[12%] right-[18%] w-20 h-20 border-2 border-accent/14 float-medium',
      'bottom-[24%] left-[18%] w-14 h-14 border-2 border-slate-blue/14 float-slow',
      'top-[45%] left-[4%] w-8 h-8 bg-accent/8 float-fast',
    ],
    cat: { type: 'logo', className: 'bottom-[14%] right-[7%] text-accent opacity-12 float-medium', size: 28 },
    arc: { className: 'top-[6%] left-[16%] opacity-12 float-slow', color: 'var(--color-accent)' },
  },
  skills: {
    blobs: [
      'top-8 -left-16 w-64 h-64 bg-slate-blue/12 float-slow',
      'bottom-4 -right-16 w-60 h-60 bg-accent/12 float-medium',
    ],
    paws: [
      { size: 38, className: 'top-[8%] right-[7%] text-accent opacity-14 rotate-[18deg] float-slow' },
      { size: 24, className: 'top-[22%] left-[6%] text-slate-blue opacity-14 rotate-[-25deg] float-fast' },
      { size: 30, className: 'top-[54%] left-[3%] text-accent opacity-12 rotate-[35deg] float-medium' },
      { size: 44, className: 'bottom-[10%] right-[9%] text-slate-blue opacity-12 rotate-[-15deg] float-slow' },
      { size: 20, className: 'bottom-[22%] left-[15%] text-accent opacity-12 rotate-[20deg] float-fast' },
    ],
    rings: [
      'top-[14%] left-[18%] w-22 h-22 border-2 border-slate-blue/14 float-slow',
      'bottom-[16%] right-[18%] w-16 h-16 border-2 border-accent/14 float-medium',
      'top-[40%] right-[4%] w-10 h-10 bg-slate-blue/10 float-fast',
    ],
    cat: { type: 'tail', className: 'bottom-[8%] left-[5%] text-accent opacity-14', size: 32 },
    arc: { className: 'bottom-[6%] right-[22%] opacity-12 float-medium', color: 'var(--color-slate-blue)' },
  },
  tools: {
    blobs: [
      'top-6 -right-14 w-60 h-60 bg-accent/12 float-medium',
      'bottom-6 -left-14 w-56 h-56 bg-slate-blue/12 float-slow',
    ],
    paws: [
      { size: 36, className: 'top-[10%] left-[7%] text-slate-blue opacity-14 rotate-[20deg] float-medium' },
      { size: 28, className: 'top-[18%] right-[6%] text-accent opacity-14 rotate-[-22deg] float-fast' },
      { size: 40, className: 'bottom-[12%] right-[8%] text-accent opacity-12 rotate-[16deg] float-slow' },
      { size: 24, className: 'bottom-[16%] left-[12%] text-slate-blue opacity-14 rotate-[-28deg] float-medium' },
    ],
    rings: [
      'top-[16%] right-[16%] w-18 h-18 border-2 border-accent/14 float-slow',
      'bottom-[20%] left-[20%] w-12 h-12 bg-accent/8 float-fast',
    ],
    cat: { type: 'logo', className: 'top-[12%] right-[10%] text-slate-blue opacity-10 float-slow', size: 26 },
    arc: { className: 'top-[8%] left-[20%] opacity-10 float-medium', color: 'var(--color-accent)' },
  },
  projects: {
    blobs: [
      'top-10 -right-16 w-72 h-72 bg-accent/12 float-slow',
      'bottom-10 -left-16 w-68 h-68 bg-slate-blue/12 float-medium',
      'top-1/2 left-1/2 -translate-x-1/2 w-56 h-56 bg-accent/8 float-fast',
    ],
    paws: [
      { size: 46, className: 'top-[6%] left-[5%] text-accent opacity-14 rotate-[-16deg] float-slow' },
      { size: 32, className: 'top-[14%] right-[6%] text-slate-blue opacity-14 rotate-[24deg] float-medium' },
      { size: 26, className: 'top-[46%] left-[3%] text-slate-blue opacity-12 rotate-[35deg] float-fast' },
      { size: 36, className: 'top-[52%] right-[3%] text-accent opacity-12 rotate-[-20deg] float-medium' },
      { size: 42, className: 'bottom-[8%] right-[10%] text-slate-blue opacity-12 rotate-[-25deg] float-slow' },
      { size: 24, className: 'bottom-[12%] left-[14%] text-accent opacity-14 rotate-[15deg] float-fast' },
    ],
    rings: [
      'top-[9%] right-[18%] w-24 h-24 border-2 border-accent/14 float-medium',
      'bottom-[14%] left-[8%] w-16 h-16 border-2 border-slate-blue/14 float-slow',
      'top-[36%] right-[5%] w-10 h-10 bg-accent/8 float-fast',
      'bottom-[34%] left-[4%] w-7 h-7 bg-slate-blue/10 float-medium',
    ],
    cat: { type: 'logo', className: 'top-[26%] left-[2%] text-accent opacity-12 float-slow', size: 28 },
    arc: { className: 'bottom-[5%] left-[28%] opacity-12 float-slow', color: 'var(--color-accent)' },
  },
  experience: {
    blobs: [
      'top-8 -right-12 w-60 h-60 bg-accent/12 float-medium',
      'bottom-12 -left-12 w-64 h-64 bg-slate-blue/12 float-slow',
    ],
    paws: [
      { size: 40, className: 'top-[8%] left-[6%] text-slate-blue opacity-14 rotate-[18deg] float-slow' },
      { size: 28, className: 'top-[18%] right-[8%] text-accent opacity-14 rotate-[-15deg] float-fast' },
      { size: 34, className: 'top-[48%] right-[5%] text-slate-blue opacity-12 rotate-[28deg] float-medium' },
      { size: 46, className: 'bottom-[14%] left-[7%] text-accent opacity-12 rotate-[-22deg] float-slow' },
      { size: 24, className: 'bottom-[10%] right-[14%] text-accent opacity-14 rotate-[20deg] float-fast' },
    ],
    rings: [
      'top-[14%] right-[16%] w-20 h-20 border-2 border-slate-blue/14 float-slow',
      'bottom-[22%] right-[6%] w-12 h-12 bg-accent/8 float-medium',
      'top-[62%] left-[5%] w-14 h-14 border-2 border-accent/14 float-medium',
    ],
    cat: { type: 'tail', className: 'top-[32%] right-[4%] text-slate-blue opacity-14', size: 34 },
    arc: { className: 'top-[6%] right-[22%] opacity-12 float-medium', color: 'var(--color-slate-blue)' },
  },
  contact: {
    blobs: [
      'top-8 -left-14 w-56 h-56 bg-accent/12 float-slow',
      'bottom-8 -right-14 w-56 h-56 bg-slate-blue/12 float-medium',
    ],
    paws: [
      { size: 36, className: 'top-[12%] left-[8%] text-accent opacity-14 rotate-[-20deg] float-medium' },
      { size: 28, className: 'top-[16%] right-[10%] text-slate-blue opacity-14 rotate-[26deg] float-slow' },
      { size: 40, className: 'bottom-[14%] right-[8%] text-accent opacity-12 rotate-[-18deg] float-slow' },
      { size: 24, className: 'bottom-[18%] left-[12%] text-slate-blue opacity-14 rotate-[20deg] float-fast' },
    ],
    rings: [
      'top-[22%] right-[16%] w-18 h-18 border-2 border-accent/14 float-medium',
      'bottom-[24%] left-[18%] w-14 h-14 border-2 border-slate-blue/14 float-slow',
      'top-[50%] left-[6%] w-9 h-9 bg-accent/8 float-fast',
    ],
    cat: { type: 'logo', className: 'bottom-[12%] left-[7%] text-accent opacity-12 float-medium', size: 28 },
    arc: { className: 'top-[10%] left-[22%] opacity-12 float-slow', color: 'var(--color-accent)' },
  },
}

export default function SectionDecor({ variant = 'about' }) {
  const cfg = PRESETS[variant] || PRESETS.about

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {/* Gradient blobs */}
      {cfg.blobs.map((cls, i) => (
        <div
          key={`blob-${i}`}
          className={`absolute rounded-full blur-3xl ${cls}`}
          style={{ animationDelay: `${i * 1.8}s` }}
        />
      ))}

      {/* Scattered paw prints */}
      {cfg.paws.map((paw, i) => (
        <PawPrint
          key={`paw-${i}`}
          size={paw.size}
          className={`absolute ${paw.className}`}
          style={{ animationDelay: `${i * 0.9}s` }}
        />
      ))}

      {/* Geometric rings & soft dots */}
      {cfg.rings.map((cls, i) => (
        <div
          key={`ring-${i}`}
          className={`absolute rounded-full ${cls}`}
          style={{ animationDelay: `${i * 1.4}s` }}
        />
      ))}

      {/* Cat silhouette or wagging tail accent */}
      {cfg.cat?.type === 'logo' && (
        <CatLogo size={cfg.cat.size} className={`absolute ${cfg.cat.className}`} />
      )}
      {cfg.cat?.type === 'tail' && (
        <CatTail size={cfg.cat.size} className={`absolute ${cfg.cat.className}`} />
      )}

      {/* Dotted decorative arc */}
      {cfg.arc && (
        <svg className={`absolute ${cfg.arc.className}`} width="110" height="55" viewBox="0 0 110 55">
          <path
            d="M8 48 Q55 0 102 48"
            stroke={cfg.arc.color}
            strokeWidth="1.5"
            strokeDasharray="4 6"
            fill="none"
          />
        </svg>
      )}
    </div>
  )
}
