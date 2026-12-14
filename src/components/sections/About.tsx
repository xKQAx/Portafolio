import { useTranslation } from 'react-i18next'
import { contactInfo, getCvUrl } from '../../config/site'

export function About() {
  const { t, i18n } = useTranslation('translation', { keyPrefix: 'redesign' })
  const tools = ['React', 'Python', 'JavaScript', 'HTML & CSS', 'APIs RESTful', 'Git & GitHub', 'cPanel', t('spanish'), t('english')]
  const stats = [{ value: '2', label: 'clients' }, { value: '2', label: 'countries' }, { value: '✓', label: 'support' }]

  return (
    <section className="portfolio-container about-section" id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title" data-motion>{t('aboutTitle')}</h2>
        <p data-motion>{t('bio')}</p>
        <div className="about-links" data-motion>
          <a href={getCvUrl(i18n.language)} target="_blank" rel="noopener noreferrer">{t('resume')}</a>
          <a href={contactInfo.linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <div>
        <dl className="about-stats">
          {stats.map((item) => <div key={item.label} data-motion="scale"><dt>{t('profileStats.' + item.label)}</dt><dd>{item.value}</dd></div>)}
        </dl>
        <p className="about-tools-label">{t('tools')}</p>
        <ul className="chip-list about-tools" id="skills" data-motion>
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </section>
  )
}
