import { useState } from 'react'
import PawPrint from '../icons/PawPrint'
import SocialIcon from '../icons/SocialIcon'
import PawDivider from '../icons/PawDivider'
import { useLanguage } from '../../hooks/useLanguage'
import useFadeIn from '../../hooks/useFadeIn'

/**
 * Contact — Direct contact info, simple form + social icons.
 * Form action is read from VITE_FORM_ENDPOINT env variable.
 */
export default function Contact() {
  const { content } = useLanguage()
  const { contact, socials, ui } = content
  const ref = useFadeIn()
  const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT || '#'

  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formEndpoint === '#') {
      const formData = new FormData(e.target)
      const name = formData.get('name') || ''
      const message = formData.get('message') || ''
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(String(message))}`
      return
    }
    setStatus('sending')
    try {
      const data = new FormData(e.target)
      const res = await fetch(formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('sent')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PawDivider />
      <section id="contact" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 left-[8%] w-36 h-36 rounded-full bg-accent/8 blur-2xl float-slow" />
          <div className="absolute bottom-10 right-[10%] w-28 h-28 rounded-full bg-slate-blue/6 blur-2xl float-medium" style={{ animationDelay: '2s' }} />
          <PawPrint size={20} className="absolute top-20 right-[25%] text-accent opacity-10 rotate-[30deg] float-medium" />
          <PawPrint size={16} className="absolute bottom-20 left-[30%] text-slate-blue opacity-8 rotate-[-20deg] float-fast" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-2xl mx-auto relative">
          <div ref={ref} className="fade-in-section">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-cream text-center mb-3">
              {contact.title}
            </h2>
            <p className="font-body text-navy-light dark:text-muted text-center mb-6">
              {contact.subtitle}
            </p>

            {/* Quick contact pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-8 text-sm">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="px-3.5 py-1.5 rounded-full bg-accent/10 text-navy dark:text-cream hover:text-accent transition-colors no-underline"
                >
                  {contact.email}
                </a>
              )}
              {contact.phone && (
                <span className="px-3.5 py-1.5 rounded-full bg-slate-blue/12 text-navy dark:text-cream">
                  {contact.phone}
                </span>
              )}
              {contact.location && (
                <span className="px-3.5 py-1.5 rounded-full bg-slate-blue/12 text-navy dark:text-cream">
                  {contact.location}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="sr-only">{contact.formFields.namePlaceholder}</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder={contact.formFields.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border-2 border-accent/15 dark:border-dark-border bg-white dark:bg-dark-surface text-navy dark:text-cream font-body focus:border-accent focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">{contact.formFields.emailPlaceholder}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder={contact.formFields.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-xl border-2 border-accent/15 dark:border-dark-border bg-white dark:bg-dark-surface text-navy dark:text-cream font-body focus:border-accent focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">{contact.formFields.messagePlaceholder}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder={contact.formFields.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border-2 border-accent/15 dark:border-dark-border bg-white dark:bg-dark-surface text-navy dark:text-cream font-body focus:border-accent focus:outline-none transition-colors resize-y"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="cat-btn w-full justify-center text-base disabled:opacity-60"
              >
                <PawPrint size={16} className="text-white" />
                {status === 'sending' ? ui.sending : status === 'sent' ? ui.sent : contact.formFields.submitText}
              </button>
              {status === 'error' && (
                <p className="text-red-500 text-sm text-center">{ui.formError}</p>
              )}
            </form>

            {/* Social links */}
            <div className="flex justify-center gap-4 mt-10">
              {socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target={s.url.startsWith('http') ? '_blank' : undefined}
                  rel={s.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-navy dark:text-cream hover:text-accent transition-colors no-underline"
                  aria-label={s.platform}
                >
                  <SocialIcon type={s.icon} size={44} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
