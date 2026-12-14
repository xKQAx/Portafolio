import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const options = ['fix', 'performance', 'feature'] as const

export function SupportOptions() {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign.supportOptions' })
  const [selected, setSelected] = useState<(typeof options)[number]>('fix')

  return (
    <div className="support-options">
      <div className="support-choices">
        <h3>{t('heading')}</h3>
        <div className="support-controls" role="group" aria-label={t('heading')}>
          {options.map((option) => (
            <button key={option} type="button" aria-pressed={selected === option} aria-controls="support-example"
              onClick={() => setSelected(option)}>
              {t(option + '.title')}<span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>
      <div className="support-example" id="support-example">
        <div aria-live="polite" aria-atomic="true">
          <div className="support-example-copy" key={selected}>
            <h3>{t(selected + '.heading')}</h3>
            <ul>
              <li>{t(selected + '.first')}</li>
              <li>{t(selected + '.second')}</li>
            </ul>
            <p>{t(selected + '.outcome')}</p>
          </div>
        </div>
        <a className="portfolio-button button-outline" href="#contact">{t('contact')}</a>
      </div>
    </div>
  )
}
