import { useState } from 'react'
import PawPrint from '../icons/PawPrint'
import PawDivider from '../icons/PawDivider'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * Resume — Embedded CV section (`#cv`) supporting per-language PDFs (`/cv/cv-en.pdf`, `/cv/cv-id.pdf`),
 * an interactive Quick Summary view for mobile convenience, and a graceful placeholder state
 * when a language's PDF isn't attached yet.
 */
export default function Resume() {
  const { content } = useLanguage()
  const { cv, about, experience } = content
  const ref = useFadeIn()
  const [viewMode, setViewMode] = useState('pdf') // 'pdf' | 'summary'

  const activePdfUrl = cv.isAvailable ? cv.pdfUrl : cv.fallbackPdfUrl
  const activeDownloadName = cv.isAvailable ? cv.downloadName : cv.fallbackDownloadName

  return (
    <>
      <PawDivider />
      <section id="cv" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-12 left-[6%] w-40 h-40 rounded-full bg-accent/8 blur-3xl float-slow" />
          <div className="absolute bottom-12 right-[6%] w-36 h-36 rounded-full bg-slate-blue/8 blur-3xl float-medium" style={{ animationDelay: '2s' }} />
          <PawPrint size={24} className="absolute top-20 right-[12%] text-accent opacity-10 rotate-[20deg] float-medium" />
          <PawPrint size={18} className="absolute bottom-20 left-[14%] text-slate-blue opacity-8 rotate-[-20deg] float-fast" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div ref={ref} className="fade-in-section">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-cream text-center mb-3">
              {cv.title}
            </h2>
            <p className="font-body text-navy-light dark:text-muted text-center max-w-2xl mx-auto mb-10">
              {cv.subtitle}
            </p>

            <div className="cat-card p-5 sm:p-8 pt-8">
              {/* Toolbar */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 mb-6 border-b border-accent/15 dark:border-dark-border">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/12 text-accent-dark dark:text-accent text-xs font-heading font-semibold">
                    <PawPrint size={12} className="text-accent" />
                    {cv.badge}
                  </span>

                  {/* View Mode Switcher */}
                  <div className="inline-flex rounded-full p-0.5 bg-navy/8 dark:bg-dark-bg border border-accent/15">
                    <button
                      type="button"
                      onClick={() => setViewMode('pdf')}
                      className={`px-3 py-1 rounded-full text-xs font-heading font-semibold transition-colors cursor-pointer ${
                        viewMode === 'pdf'
                          ? 'bg-navy text-cream dark:bg-accent dark:text-white'
                          : 'text-navy-light dark:text-muted hover:text-accent'
                      }`}
                    >
                      {cv.pdfTabLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('summary')}
                      className={`px-3 py-1 rounded-full text-xs font-heading font-semibold transition-colors cursor-pointer ${
                        viewMode === 'summary'
                          ? 'bg-navy text-cream dark:bg-accent dark:text-white'
                          : 'text-navy-light dark:text-muted hover:text-accent'
                      }`}
                    >
                      {cv.summaryTabLabel}
                    </button>
                  </div>
                </div>

                {/* Download & Open Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  {activePdfUrl && (
                    <>
                      <a
                        href={activePdfUrl}
                        download={activeDownloadName}
                        className="cat-btn text-sm py-2! px-4! no-underline"
                      >
                        <PawPrint size={14} className="text-white" />
                        <span>{cv.isAvailable ? cv.downloadBtn : cv.fallbackBtn}</span>
                      </a>
                      <a
                        href={activePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-navy/15 dark:border-cream/20 text-sm font-heading font-semibold text-navy dark:text-cream hover:border-accent hover:text-accent transition-colors no-underline"
                      >
                        <span>{cv.openTabBtn}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </>
                  )}
                </div>
              </div>

              {/* PDF Preview Tab */}
              {viewMode === 'pdf' ? (
                cv.isAvailable ? (
                  <div className="rounded-xl overflow-hidden border border-accent/20 bg-navy/5 dark:bg-dark-bg">
                    <iframe
                      src={`${cv.pdfUrl}#view=FitH`}
                      title={cv.iframeTitle}
                      className="w-full h-[640px] sm:h-[780px] border-0"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border-2 border-dashed border-accent/35 bg-cream/60 dark:bg-dark-bg/70 p-8 sm:p-10 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/15 text-accent mb-4">
                      <PawPrint size={28} />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-navy dark:text-cream mb-2">
                      {cv.unavailableTitle}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-navy-light dark:text-muted max-w-xl mx-auto mb-6 leading-relaxed">
                      {cv.unavailableDesc}
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <a
                        href={cv.fallbackPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cat-btn text-sm py-2.5! px-5! no-underline"
                      >
                        <PawPrint size={14} className="text-white" />
                        <span>{cv.fallbackBtn}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setViewMode('summary')}
                        className="px-5 py-2.5 rounded-xl border-2 border-navy/20 dark:border-cream/20 text-sm font-heading font-semibold text-navy dark:text-cream hover:border-accent hover:text-accent transition-colors cursor-pointer"
                      >
                        {cv.summaryTabLabel}
                      </button>
                    </div>
                  </div>
                )
              ) : (
                /* Interactive Summary Tab */
                <div className="space-y-6 font-body text-sm sm:text-base">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy dark:text-cream mb-2 flex items-center gap-2">
                      <PawPrint size={14} className="text-accent" />
                      {cv.summarySections.profileHeading}
                    </h3>
                    <p className="text-navy-light dark:text-muted leading-relaxed">
                      {cv.summarySections.profileText}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy dark:text-cream mb-3 flex items-center gap-2">
                        <PawPrint size={14} className="text-accent" />
                        {cv.summarySections.educationHeading}
                      </h3>
                      <div className="space-y-3">
                        {about.education.map((edu, idx) => (
                          <div key={idx} className="border-l-2 border-accent/35 pl-3">
                            <p className="font-heading font-semibold text-navy dark:text-cream">{edu.school}</p>
                            <p className="text-accent text-xs font-semibold">{edu.degree}</p>
                            <p className="text-xs text-muted">{edu.period} • {edu.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy dark:text-cream mb-3 flex items-center gap-2">
                        <PawPrint size={14} className="text-accent" />
                        {cv.summarySections.certificationsHeading}
                      </h3>
                      <div className="space-y-3">
                        {about.credentials.map((cred, idx) => (
                          <div key={idx} className="border-l-2 border-slate-blue/40 pl-3">
                            <p className="font-heading font-semibold text-navy dark:text-cream">{cred.title}</p>
                            <p className="text-xs text-muted">{cred.period}</p>
                            <p className="text-xs text-navy-light dark:text-muted mt-0.5">{cred.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy dark:text-cream mb-3 flex items-center gap-2">
                      <PawPrint size={14} className="text-accent" />
                      {cv.summarySections.experienceHeading}
                    </h3>
                    <div className="space-y-3">
                      {experience.items.map((exp, idx) => (
                        <div key={idx} className="rounded-xl p-4 bg-cream/70 dark:bg-dark-bg/60 border border-accent/15">
                          <div className="flex flex-wrap justify-between gap-2">
                            <p className="font-heading font-semibold text-navy dark:text-cream">
                              {exp.role} — <span className="text-accent">{exp.company}</span>
                            </p>
                            <span className="text-xs text-muted">{exp.period}</span>
                          </div>
                          <p className="text-xs text-navy-light dark:text-muted mt-1">{exp.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 text-xs text-navy-light dark:text-muted">
                    <span className="font-heading font-semibold text-navy dark:text-cream">
                      {cv.summarySections.softSkillsLabel}:
                    </span>{' '}
                    {cv.summarySections.softSkills}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
