import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })

  return (
    <footer className="portfolio-container site-footer">
      <p>Santiago Cacua Villamizar · Bucaramanga, Colombia · {t('footerNote')}</p>
    </footer>
  )
}
