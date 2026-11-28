import PawPrint from '../icons/PawPrint'
import PawDivider from '../icons/PawDivider'
import TechIcon from '../icons/TechIcon'
import SectionDecor from '../ui/SectionDecor'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * Tools — Developer tools, GIS engines, and cloud/integration platforms,
 * separated cleanly from Technical Skills.
 */
export default function Tools() {
  const { content } = useLanguage()
  const { tools } = content
  const ref = useFadeIn()

  return (
    <>
      <PawDivider />
      <section id="tools" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <SectionDecor variant="tools" />

        <div className="max-w-5xl mx-auto relative">
          <div ref={ref} className="fade-in-section">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-cream text-center mb-3">
              {tools.title}
            </h2>
            {tools.subtitle && (
              <p className="font-body text-navy-light dark:text-muted text-center max-w-2xl mx-auto mb-12">
                {tools.subtitle}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {tools.categories.map((cat) => (
                <div key={cat.name} className="cat-card p-6 pt-8">
                  <h3 className="font-heading text-xl font-semibold text-accent mb-4 flex items-center gap-2">
                    <PawPrint size={16} className="text-accent" />
                    {cat.name}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {cat.items.map((tool) => (
                      <span key={tool.name} className="skill-chip cursor-default">
                        <TechIcon icon={tool.icon} />
                        <span>{tool.name}</span>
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
