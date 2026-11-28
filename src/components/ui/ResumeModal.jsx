import { useState, useEffect } from 'react'
import PawPrint from '../icons/PawPrint'
import { useLanguage } from '../../hooks/useLanguage'

/**
 * ResumeModal — Accessible modal window for viewing and downloading the CV
 * without cluttering the main page layout.
 * Supports per-language PDFs (`/cv/cv-en.pdf`, `/cv/cv-id.pdf`), Quick Summary view,
 * Escape key closing, backdrop click closing, and body scroll locking.
 */
export default function ResumeModal({ isOpen, onClose }) {
  const { content } = useLanguage()
  const { cv, about, experience, ui } = content
  const [viewMode, setViewMode] = useState('pdf') // 'pdf' | 'summary'

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const activePdfUrl = cv.isAvailable ? cv.pdfUrl : cv.fallbackPdfUrl
  const activeDownloadName = cv.isAvailable ? cv.downloadName : cv.fallbackDownloadName

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-6 bg-navy/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={cv.iframeTitle}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-dark-surface shadow-2xl border border-accent/25 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 border-b border-accent/15 dark:border-dark-border bg-cream/70 dark:bg-dark-bg/70">
          <div className="flex flex-wrap items-center gap-2.5 pr-10 sm:pr-0">
            <PawPrint size={18} className="text-accent shrink-0" />
            <h2 className="font-heading text-lg sm:text-xl font-bold text-navy dark:text-cream">
              {cv.title}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-accent/12 text-accent-dark dark:text-accent text-xs font-heading font-semibold">
              {cv.badge}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Switcher */}
            <div className="inline-flex rounded-full p-0.5 bg-navy/8 dark:bg-dark-surface border border-accent/15">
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

            {activePdfUrl && (
              <>
                <a
                  href={activePdfUrl}
                  download={activeDownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-accent text-white hover:bg-accent-dark text-xs font-heading font-semibold transition-colors no-underline"
                >
                  <PawPrint size={12} className="text-white" />
                  <span>{cv.isAvailable ? cv.downloadBtn : cv.fallbackBtn}</span>
                </a>
                <a
                  href={activePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-navy/20 dark:border-cream/20 text-xs font-heading font-semibold text-navy dark:text-cream hover:border-accent hover:text-accent transition-colors no-underline"
                >
                  <span>{cv.openTabBtn}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={ui.closePreview}
              className="absolute top-3.5 right-3.5 sm:static w-8 h-8 rounded-full bg-navy/10 dark:bg-cream/10 text-navy dark:text-cream hover:bg-accent hover:text-white font-bold flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {viewMode === 'pdf' ? (
            cv.isAvailable ? (
              <div className="rounded-xl overflow-hidden border border-accent/20 bg-navy/5 dark:bg-dark-bg">
                <iframe
                  src={`${cv.pdfUrl}#view=FitH`}
                  title={cv.iframeTitle}
                  className="w-full h-[70vh] sm:h-[75vh] border-0"
                />
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-accent/35 bg-cream/60 dark:bg-dark-bg/70 p-6 sm:p-10 text-center">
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
            /* Quick Summary View */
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
  )
}
