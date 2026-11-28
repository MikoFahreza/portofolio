import PawPrint from '../icons/PawPrint'
import PawDivider from '../icons/PawDivider'
import TechIcon from '../icons/TechIcon'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * Skills — Technical skills grouped by category (languages, frameworks, databases, concepts).
 * Each chip uses its authentic stack icon and reveals cat ears on hover.
 */
export default function Skills() {
  const { content } = useLanguage()
  const { skills } = content
  const ref = useFadeIn()

  return (
    <>
      <PawDivider />
      <section id="skills" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-12 left-[5%] w-40 h-40 rounded-full bg-slate-blue/6 blur-2xl float-slow" />
          <div className="absolute bottom-12 right-[8%] w-36 h-36 rounded-full bg-accent/8 blur-2xl float-medium" style={{ animationDelay: '2s' }} />
          <PawPrint size={24} className="absolute top-20 left-[80%] text-accent opacity-8 rotate-[-25deg] float-fast" />
          <PawPrint size={16} className="absolute bottom-20 right-[70%] text-slate-blue opacity-6 rotate-[35deg] float-medium" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div ref={ref} className="fade-in-section">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-cream text-center mb-3">
              {skills.title}
            </h2>
            {skills.subtitle && (
              <p className="font-body text-navy-light dark:text-muted text-center max-w-2xl mx-auto mb-12">
                {skills.subtitle}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skills.categories.map((cat) => (
                <div key={cat.name} className="cat-card p-6 pt-8">
                  <h3 className="font-heading text-xl font-semibold text-accent mb-4 flex items-center gap-2">
                    <PawPrint size={16} className="text-accent" />
                    {cat.name}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {cat.items.map((skill) => (
                      <span key={skill.name} className="skill-chip cursor-default">
                        <TechIcon icon={skill.icon} />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
