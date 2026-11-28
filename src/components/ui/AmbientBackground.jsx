import PawPrint from '../icons/PawPrint'
import CatLogo from '../icons/CatLogo'

/**
 * AmbientBackground — Persistent viewport backdrop visible across the entire scroll journey.
 * Combines a subtle dot-grid texture with softly glowing orbs and edge cat ornaments.
 */
export default function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-dot-pattern"
      aria-hidden="true"
    >
      {/* Persistent edge gradient glows */}
      <div className="absolute top-[12%] -left-24 w-72 h-72 rounded-full bg-accent/8 blur-3xl float-slow" />
      <div
        className="absolute top-[45%] -right-24 w-80 h-80 rounded-full bg-slate-blue/10 blur-3xl float-medium"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-[8%] left-[12%] w-72 h-72 rounded-full bg-accent/7 blur-3xl float-slow"
        style={{ animationDelay: '4s' }}
      />

      {/* Side-margin ambient cat details (visible while scrolling through lower sections) */}
      <PawPrint
        size={34}
        className="hidden md:block absolute top-[28%] left-[2.5%] text-accent opacity-10 rotate-[-18deg] float-medium"
      />
      <PawPrint
        size={26}
        className="hidden md:block absolute top-[62%] right-[2.5%] text-slate-blue opacity-12 rotate-[22deg] float-slow"
        style={{ animationDelay: '1.5s' }}
      />
      <PawPrint
        size={30}
        className="hidden md:block absolute bottom-[18%] left-[3%] text-slate-blue opacity-10 rotate-[14deg] float-fast"
      />
      <CatLogo
        size={26}
        className="hidden lg:block absolute top-[52%] left-[2%] text-accent opacity-8 float-slow"
        style={{ animationDelay: '3s' }}
      />
      <CatLogo
        size={24}
        className="hidden lg:block absolute top-[34%] right-[2%] text-slate-blue opacity-8 float-medium"
        style={{ animationDelay: '2.5s' }}
      />

      {/* Subtle geometric rings along edges */}
      <div className="hidden md:block absolute top-[72%] right-[4%] w-16 h-16 rounded-full border-2 border-accent/10 float-slow" />
      <div className="hidden md:block absolute top-[40%] left-[4%] w-12 h-12 rounded-full border-2 border-slate-blue/10 float-medium" />
    </div>
  )
}
