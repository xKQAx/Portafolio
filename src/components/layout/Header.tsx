import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header({ ambientPaused, onToggleAmbient }: { ambientPaused: boolean; onToggleAmbient: () => void }) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="portfolio-container header-inner">
        <a className="site-brand" href="#hero" onClick={() => setOpen(false)}>
          <svg className="site-brand-filter" width={0} height={0} aria-hidden="true" focusable="false">
            <filter id="kqa-logo-transparency" colorInterpolationFilters="sRGB">
              {/* Remove the navy background while retaining the original white and blue mark. */}
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 1.65 0 -.42" />
            </filter>
          </svg>
          <img src={`${import.meta.env.BASE_URL}kqa-logo.png`} width={400} height={300} alt="KQA" />
        </a>
        <button ref={toggle} type="button" className="menu-toggle" aria-label={t(open ? 'closeMenu' : 'openMenu')}
          aria-controls="portfolio-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="portfolio-navigation" className="header-nav" data-open={open} aria-label={t('navigation')}>
          <a href="#system" onClick={() => setOpen(false)}>{t('buildNav')}</a>
          <a href="#contact" onClick={() => setOpen(false)}>{t('contactNav')}</a>
        </nav>
        <LanguageSwitcher />
        <button className="ambient-toggle" type="button" aria-label={t(ambientPaused ? 'resumeMotion' : 'pauseMotion')}
          title={t(ambientPaused ? 'resumeMotion' : 'pauseMotion')} data-paused={ambientPaused} onClick={onToggleAmbient}>
          <span className="ambient-toggle-icon" aria-hidden="true" />
        </button>
        <a className="portfolio-button header-cta" href="#contact">{t('cta')}</a>
      </div>
    </header>
  )
}
