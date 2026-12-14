import { useTranslation } from 'react-i18next'
import { alonsoCaptures } from '../../config/projects'
import type { ServiceKey } from '../../config/projects'
import { ProjectGallery } from '../ui/ProjectGallery'
import { OpmyShowcase } from './OpmyShowcase'
import { SupportOptions } from './SupportOptions'

const serviceKeys: ServiceKey[] = ['system', 'web', 'support']

export function Services({ active, onSelect }: { active: ServiceKey; onSelect: (service: ServiceKey) => void }) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })

  return (
    <section className="portfolio-container portfolio-services" id="services" aria-label={t('serviceLabel')}>
      <div className="service-list">
        {serviceKeys.map((service) => (
          <div key={service} className="service-item" data-motion data-active={active === service}>
            <h2>
              <button type="button" aria-expanded={active === service} aria-controls={'service-' + service}
                onClick={() => onSelect(service)}>{t('services.' + service + '.title')}</button>
            </h2>
            <p id={'service-' + service} hidden={active !== service}>{t('services.' + service + '.description')}</p>
          </div>
        ))}
      </div>
      <div className="service-demo portfolio-grid" data-motion id="projects" role="region" aria-label={t('projectPreview')} tabIndex={-1}>
        <div className="service-panel" key={active}>
          {active === 'system' && <ProjectGallery captures={alonsoCaptures} project="Alonso Landscape"
            browserLabel={t('privateSystem') + ' · Alonso Landscape'} />}
          {active === 'web' && <OpmyShowcase />}
          {active === 'support' && <SupportOptions />}
        </div>
      </div>
    </section>
  )
}
