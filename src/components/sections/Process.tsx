import { useTranslation } from 'react-i18next'

const steps = ['talk', 'plan', 'build', 'deliver'] as const

export function Process() {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })

  return (
    <section className="portfolio-container process-section" id="process" aria-labelledby="process-title">
      <h2 id="process-title" data-motion>{t('processTitle')}</h2>
      <ol className="process-steps">
        {steps.map((step, index) => (
          <li key={step} data-motion>
            <span className="process-number" aria-hidden="true">{index + 1}</span>
            <div><h3>{t('steps.' + step + '.title')}</h3><p>{t('steps.' + step + '.description')}</p></div>
          </li>
        ))}
      </ol>
    </section>
  )
}
