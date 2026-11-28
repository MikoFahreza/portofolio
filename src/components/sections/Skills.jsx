import PawPrint from '../icons/PawPrint'
import PawDivider from '../icons/PawDivider'
import TechIcon from '../icons/TechIcon'
import SectionDecor from '../ui/SectionDecor'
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
        <SectionDecor variant="skills" />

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
