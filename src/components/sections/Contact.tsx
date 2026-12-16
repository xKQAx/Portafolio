import { useTranslation } from 'react-i18next'
import { contactInfo } from '../../config/site'
import { ContactForm } from './ContactForm'

export function Contact({ draft, onSent }: { draft: { text: string; modules: string[] } | null; onSent: () => void }) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  return (
    <section className="portfolio-container contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h2 id="contact-title" data-motion>{t('contactTitle')}</h2>
        <p data-motion>{t('contactIntro')}</p>
        {draft && <div className="contact-draft" role="status">
          <h3>{t('yourSystem')}</h3>
          {draft.modules.length > 0 && <ul className="chip-list about-tools">
            {draft.modules.map((module) => <li key={module}>{module}</li>)}
          </ul>}
        </div>}
        <p className="contact-email"><a href={'mailto:' + contactInfo.email}>{contactInfo.email}</a></p>
        <a className="portfolio-button button-outline" href={'mailto:' + contactInfo.email} data-motion>{t('emailLink')}</a>
      </div>
      <ContactForm draft={draft?.text} onSent={onSent} />
    </section>
  )
}
