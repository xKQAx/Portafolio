import { useTranslation } from 'react-i18next'

export function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div className="language-switch" role="group" aria-label="Idioma / Language">
      {['es', 'en'].map((code) => (
        <button key={code} type="button" aria-pressed={i18n.resolvedLanguage === code}
          aria-label={code === 'es' ? 'Español' : 'English'} lang={code}
          onClick={() => { void i18n.changeLanguage(code) }}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
