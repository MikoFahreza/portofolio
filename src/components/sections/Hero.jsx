import PawPrint from '../icons/PawPrint'
import CatLogo from '../icons/CatLogo'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * Hero — Full-width hero with name, profession, location badge, tagline, CTAs (including My CV modal),
 * and richly decorated background with floating shapes & cat elements.
 */
export default function Hero({ onOpenCv }) {
  const { content } = useLanguage()
  const { hero } = content
  const ref = useFadeIn()

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16"
    >
      {/* ---- Rich decorative background ---- */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Large gradient blobs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-accent/10 blur-3xl float-slow" />
        <div className="absolute top-1/4 -right-16 w-80 h-80 rounded-full bg-slate-blue/10 blur-3xl float-medium" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-20 left-1/3 w-64 h-64 rounded-full bg-accent/8 blur-3xl float-slow" style={{ animationDelay: '4s' }} />

        {/* Scattered paw prints — varied colors */}
        <PawPrint size={45} className="absolute top-[8%] left-[6%] text-accent opacity-15 rotate-[-20deg] float-slow" />
        <PawPrint size={30} className="absolute top-[15%] right-[10%] text-slate-blue opacity-12 rotate-[25deg] float-medium" />
        <PawPrint size={55} className="absolute bottom-[12%] left-[12%] text-accent opacity-10 rotate-[30deg] float-slow" style={{ animationDelay: '1s' }} />
        <PawPrint size={38} className="absolute bottom-[20%] right-[6%] text-slate-blue opacity-15 rotate-[-10deg] float-medium" style={{ animationDelay: '3s' }} />
        <PawPrint size={25} className="absolute top-[50%] left-[45%] text-accent opacity-8 rotate-[45deg] float-fast" />
        <PawPrint size={20} className="absolute top-[30%] left-[25%] text-slate-blue opacity-10 rotate-[-30deg] float-medium" style={{ animationDelay: '2s' }} />
        <PawPrint size={35} className="absolute top-[65%] right-[20%] text-accent opacity-10 rotate-[15deg] float-slow" style={{ animationDelay: '5s' }} />
        <PawPrint size={18} className="absolute top-[75%] left-[70%] text-slate-blue opacity-8 rotate-[-45deg] float-fast" style={{ animationDelay: '1s' }} />

        {/* Geometric rings & dots */}
        <div className="absolute top-[6%] right-[18%] w-24 h-24 rounded-full border-2 border-accent/12 float-medium" />
        <div className="absolute bottom-[18%] left-[22%] w-16 h-16 rounded-full border-2 border-slate-blue/12 float-slow" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[35%] right-[4%] w-12 h-12 rounded-full bg-accent/6 float-fast" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[70%] left-[8%] w-8 h-8 rounded-full bg-slate-blue/10 float-medium" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[20%] left-[55%] w-6 h-6 rounded-full bg-accent/8 float-fast" style={{ animationDelay: '4s' }} />

        {/* Small floating cat silhouettes */}
        <CatLogo size={28} className="absolute top-[12%] left-[75%] text-accent opacity-10 float-slow" />
        <CatLogo size={22} className="absolute bottom-[30%] left-[5%] text-slate-blue opacity-8 float-medium" style={{ animationDelay: '2s' }} />

        {/* Dotted arcs */}
        <svg className="absolute top-[5%] left-[30%] opacity-8 float-slow" width="120" height="60" viewBox="0 0 120 60">
          <path d="M10 50 Q60 0 110 50" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 6" fill="none" />
        </svg>
        <svg className="absolute bottom-[10%] right-[15%] opacity-6 float-medium" width="100" height="50" viewBox="0 0 100 50" style={{ animationDelay: '3s' }}>
          <path d="M5 45 Q50 0 95 45" stroke="var(--color-slate-blue)" strokeWidth="1.5" strokeDasharray="4 6" fill="none" />
        </svg>
      </div>

      {/* ---- Content ---- */}
      <div ref={ref} className="fade-in-section relative text-center px-4 max-w-3xl mx-auto">
        {hero.location && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent/10 text-accent-dark dark:text-accent text-sm font-medium mb-4">
            <PawPrint size={12} className="text-accent" />
            <span>{hero.location}</span>
          </div>
        )}
        <p className="font-body text-muted dark:text-muted text-lg mb-2">
          {hero.greeting}
        </p>
        <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold text-navy dark:text-cream mb-4 leading-tight">
          {hero.name}
        </h1>
        <p className="font-heading text-2xl sm:text-3xl text-accent font-semibold mb-4">
          {hero.profession}
        </p>
        <p className="font-body text-navy-light dark:text-muted text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          {hero.tagline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href={hero.ctaHref} className="cat-btn text-lg no-underline">
            <PawPrint size={18} className="text-white" />
            {hero.ctaText}
          </a>
          {hero.cvCtaText && (
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-accent/40 bg-accent/10 font-heading font-semibold text-accent-dark dark:text-accent hover:bg-accent hover:text-white transition-colors cursor-pointer"
            >
              {hero.cvCtaText}
            </button>
          )}
          {hero.secondaryCtaText && (
            <a
              href={hero.secondaryCtaHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-navy/20 dark:border-cream/20 font-heading font-semibold text-navy dark:text-cream hover:border-accent hover:text-accent transition-colors no-underline"
            >
              {hero.secondaryCtaText}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
