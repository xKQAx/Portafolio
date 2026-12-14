import { useTranslation } from 'react-i18next'
import { alonsoCover, alonsoCoverCompact, opmyCover, opmyCoverCompact } from '../../config/projects'
import { PreviewChrome } from '../ui/PreviewChrome'

export function Hero({ onExplore }: { onExplore: (project: 'system' | 'web') => void }) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  const headline = t('headline')

  return (
    <section className="portfolio-container portfolio-hero" id="hero">
      <div className="hero-copy">
        <h1 aria-label={headline.replaceAll('\n', ' ')}>
          {headline.split('\n').map((line) => (
            <span className="hero-title-line" key={line} aria-hidden="true"><span>{line}</span></span>
          ))}
        </h1>
        <p>{t('intro')} <span className="desktop-hint">{t('windowHint')}</span></p>
        <div className="hero-actions">
          <a className="portfolio-button" href="#contact">{t('cta')}</a>
          <a className="portfolio-button button-outline" href="#projects" onClick={() => onExplore('web')}>{t('exploreOpmy')}</a>
        </div>
      </div>
      <div className="project-stage portfolio-grid">
        <div className="stage-sweep" aria-hidden="true" />
        <div className="stage-outline" aria-hidden="true"><i /><i /><i /><i /></div>
        <a className="stage-new" href="#contact"><span aria-hidden="true">+</span>{t('yourProject')}</a>
        <a className="stage-project stage-opmy" href="#projects" onClick={() => onExplore('web')} aria-label={t('galleryOpmy')}>
          <PreviewChrome label="opmypacificgroup.com">
            <img className="stage-cover" src={opmyCover} srcSet={opmyCoverCompact + ' 480w, ' + opmyCover + ' 960w'}
              sizes="(max-width: 760px) 46vw, (max-width: 1440px) 34vw, 440px" alt="" width={960} height={600} fetchPriority="high" />
          </PreviewChrome>
          <span className="stage-project-label" aria-hidden="true">OPMY <b>↘</b></span>
        </a>
        <a className="stage-project stage-system" href="#projects" onClick={() => onExplore('system')} aria-label={t('galleryAlonso')}>
          <PreviewChrome label={t('privateSystem') + ' · Alonso Landscape'}>
            <img className="stage-cover" src={alonsoCover} srcSet={alonsoCoverCompact + ' 480w, ' + alonsoCover + ' 960w'}
              sizes="(max-width: 760px) 46vw, (max-width: 1440px) 25vw, 320px" alt="" width={960} height={600} decoding="async" />
          </PreviewChrome>
          <span className="stage-project-label" aria-hidden="true">Alonso Landscape <b>↘</b></span>
        </a>
      </div>
    </section>
  )
}
