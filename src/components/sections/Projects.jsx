import { useState } from 'react'
import PawPrint from '../icons/PawPrint'
import PawDivider from '../icons/PawDivider'
import MediaPreview from '../ui/MediaPreview'
import ImageLightbox from '../ui/ImageLightbox'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * Projects — Card grid with cat-ear corners, whisker decorations,
 * project preview image placeholders (16:9), live site URLs, and GitHub links.
 */
export default function Projects() {
  const { content } = useLanguage()
  const { projects, ui } = content
  const ref = useFadeIn()
  const [lightboxItem, setLightboxItem] = useState(null)

  return (
    <>
      <PawDivider />
      <section id="projects" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-16 right-[5%] w-48 h-48 rounded-full bg-accent/8 blur-3xl float-slow" />
          <div className="absolute bottom-16 left-[3%] w-44 h-44 rounded-full bg-slate-blue/8 blur-3xl float-medium" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 w-32 h-32 rounded-full bg-accent/5 blur-2xl float-fast" style={{ animationDelay: '1s' }} />
          <PawPrint size={30} className="absolute top-24 left-[12%] text-accent opacity-10 rotate-[20deg] float-slow" style={{ animationDelay: '2s' }} />
          <PawPrint size={22} className="absolute bottom-24 right-[18%] text-slate-blue opacity-8 rotate-[-30deg] float-medium" />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div ref={ref} className="fade-in-section">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-cream text-center mb-3">
              {projects.title}
            </h2>
            {projects.subtitle && (
              <p className="font-body text-navy-light dark:text-muted text-center max-w-2xl mx-auto mb-12">
                {projects.subtitle}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {projects.items.map((project, i) => (
                <article
                  key={i}
                  className="cat-card p-5 pt-7 flex flex-col justify-between group"
                >
                  {/* Whiskers */}
                  <div className="whiskers-left hidden lg:flex" aria-hidden="true">
                    <span className="whisker" />
                    <span className="whisker" />
                    <span className="whisker" />
                  </div>
                  <div className="whiskers-right hidden lg:flex" aria-hidden="true">
                    <span className="whisker" />
                    <span className="whisker" />
                    <span className="whisker" />
                  </div>

                  <div>
                    {/* Preview Image Placeholder */}
                    <MediaPreview
                      src={project.image}
                      alt={project.imageAlt || `${project.title} preview`}
                      aspect="aspect-video"
                      isPlaceholder={project.isPlaceholder}
                      placeholderLabel={ui.previewPlaceholder}
                      viewPhotoLabel={ui.viewPhoto}
                      onClick={() =>
                        setLightboxItem({
                          src: project.image,
                          caption: `${project.title} (${project.period})`,
                        })
                      }
                      className="mb-4"
                    />

                    {/* Role & Period */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                      <span className="font-semibold text-accent">{project.role}</span>
                      <span className="text-muted">{project.period}</span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-navy dark:text-cream mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-body text-navy-light dark:text-muted text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-0.5 rounded-full bg-accent/10 text-accent-dark font-medium dark:bg-accent/15 dark:text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {(project.liveUrl || project.repoUrl) && (
                      <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-accent/12 dark:border-dark-border">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/15 text-accent-dark dark:text-accent hover:bg-accent hover:text-white text-xs font-heading font-semibold transition-colors no-underline"
                          >
                            <PawPrint size={11} />
                            <span>{ui.liveSite}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-blue/12 text-navy dark:text-cream hover:bg-navy hover:text-cream dark:hover:bg-slate-blue/30 text-xs font-heading font-semibold transition-colors no-underline"
                          >
                            <span>{project.repoLabel || 'GitHub'}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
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
