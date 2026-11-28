import { useState } from 'react'
import PawPrint from '../icons/PawPrint'
import PawDivider from '../icons/PawDivider'
import MediaPreview from '../ui/MediaPreview'
import ImageLightbox from '../ui/ImageLightbox'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * Experience — Vertical timeline with paw-print dots, role highlights,
 * and work/internship activity photo documentation placeholders.
 */
export default function Experience() {
  const { content } = useLanguage()
  const { experience, ui } = content
  const ref = useFadeIn()
  const [lightboxItem, setLightboxItem] = useState(null)

  return (
    <>
      <PawDivider />
      <section id="experience" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 right-[12%] w-28 h-28 rounded-full bg-accent/6 blur-2xl float-medium" />
          <div className="absolute bottom-10 left-[10%] w-32 h-32 rounded-full bg-slate-blue/8 blur-2xl float-slow" style={{ animationDelay: '2s' }} />
          <PawPrint size={20} className="absolute top-16 left-[75%] text-accent opacity-8 rotate-[15deg] float-fast" />
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div ref={ref} className="fade-in-section">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-cream text-center mb-3">
              {experience.title}
            </h2>
            {experience.subtitle && (
              <p className="font-body text-navy-light dark:text-muted text-center max-w-2xl mx-auto mb-12">
                {experience.subtitle}
              </p>
            )}

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-accent/25 dark:bg-accent/15"
                aria-hidden="true"
              />

              <div className="space-y-12">
                {experience.items.map((item, i) => (
                  <div key={i} className="relative pl-10">
                    {/* Paw dot */}
                    <div className="absolute left-0 top-1" aria-hidden="true">
                      <PawPrint size={22} className="text-accent" />
                    </div>

                    <div className="cat-card p-6 pt-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h3 className="font-heading text-xl font-bold text-navy dark:text-cream">
                          {item.role}
                        </h3>
                        <div className="flex items-center gap-2">
                          {item.type && (
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-blue/15 text-navy dark:text-cream font-medium">
                              {item.type}
                            </span>
                          )}
                          <span className="text-sm text-muted font-medium">{item.period}</span>
                        </div>
                      </div>

                      <p className="text-accent font-semibold text-sm mb-3">
                        {item.company}
                        {item.location ? ` • ${item.location}` : ''}
                      </p>

                      <p className="font-body text-navy-light dark:text-muted text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {item.highlights?.length > 0 && (
                        <ul className="space-y-2 mb-6">
                          {item.highlights.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-navy-light dark:text-muted">
                              <PawPrint size={13} className="text-accent mt-1 shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Work / Internship Documentation Photos */}
                      {item.gallery?.length > 0 && (
                        <div className="pt-4 border-t border-accent/15 dark:border-dark-border">
                          <p className="font-heading text-xs uppercase tracking-wider text-muted mb-3 flex items-center gap-1.5">
                            <PawPrint size={11} className="text-accent" />
                            {experience.galleryTitle}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {item.gallery.map((photo, pIdx) => (
                              <div key={pIdx} className="space-y-1.5">
                                <MediaPreview
                                  src={photo.src}
                                  alt={photo.caption}
                                  aspect="aspect-[4/3]"
                                  isPlaceholder={photo.isPlaceholder}
                                  placeholderLabel={ui.photoPlaceholder}
                                  viewPhotoLabel={ui.viewPhoto}
                                  onClick={() => setLightboxItem(photo)}
                                />
                                <p className="text-xs text-muted text-center">
                                  {photo.caption}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        closeLabel={ui.closePreview}
      />
    </>
  )
}
