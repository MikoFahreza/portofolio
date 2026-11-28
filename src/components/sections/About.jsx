import PawPrint from '../icons/PawPrint'
import PawDivider from '../icons/PawDivider'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * About — Bio paragraphs, paw-print bullet highlights,
 * plus Education & Credentials cards from the CV.
 */
export default function About() {
  const { content } = useLanguage()
  const { about } = content
  const ref = useFadeIn()

  return (
    <>
      <PawDivider />
      <section id="about" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-8 right-[10%] w-32 h-32 rounded-full bg-accent/8 blur-2xl float-slow" />
          <div className="absolute bottom-8 left-[8%] w-24 h-24 rounded-full bg-slate-blue/6 blur-2xl float-medium" style={{ animationDelay: '2s' }} />
          <PawPrint size={22} className="absolute top-12 right-[20%] text-accent opacity-10 rotate-[20deg] float-medium" />
          <PawPrint size={18} className="absolute bottom-16 left-[15%] text-slate-blue opacity-8 rotate-[-15deg] float-slow" style={{ animationDelay: '3s' }} />
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div ref={ref} className="fade-in-section">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-cream text-center mb-8">
              {about.title}
            </h2>

            <div className="space-y-4 font-body text-navy-light dark:text-muted text-lg leading-relaxed mb-8">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Highlights with paw bullet */}
            <ul className="space-y-3 mb-12">
              {about.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <PawPrint size={18} className="text-accent mt-1 shrink-0" />
                  <span className="text-navy dark:text-cream font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* Education & Credentials grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Education */}
              <div className="cat-card p-6 pt-8">
                <h3 className="font-heading text-xl font-bold text-navy dark:text-cream mb-4 flex items-center gap-2">
                  <PawPrint size={16} className="text-accent" />
                  {about.educationTitle}
                </h3>
                <div className="space-y-4">
                  {about.education.map((edu, i) => (
                    <div key={i} className="border-l-2 border-accent/30 pl-3.5">
                      <p className="font-heading font-semibold text-navy dark:text-cream">
                        {edu.school}
                      </p>
                      <p className="text-sm font-medium text-accent">{edu.degree}</p>
                      <p className="text-xs text-muted mt-0.5">{edu.period}</p>
                      <p className="text-sm text-navy-light dark:text-muted mt-1">{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Organizations & Certifications */}
              <div className="cat-card p-6 pt-8">
                <h3 className="font-heading text-xl font-bold text-navy dark:text-cream mb-4 flex items-center gap-2">
                  <PawPrint size={16} className="text-accent" />
                  {about.credentialsTitle}
                </h3>
                <div className="space-y-4">
                  {about.credentials.map((cred, i) => (
                    <div key={i} className="border-l-2 border-slate-blue/40 pl-3.5">
                      <p className="font-heading font-semibold text-navy dark:text-cream">
                        {cred.title}
                      </p>
                      <p className="text-xs text-muted mt-0.5">{cred.period}</p>
                      <p className="text-sm text-navy-light dark:text-muted mt-1">{cred.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
