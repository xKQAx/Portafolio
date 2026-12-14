import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { businesses, modules, presets } from '../../config/system'
import type { Business, Preset, SystemModule } from '../../config/system'
import { Chip } from '../ui/Chip'
import { SystemPreview } from './SystemPreview'

export function SystemBuilder({ onRequest }: {
  onRequest: (draft: { text: string; modules: string[] }) => void
}) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  const [business, setBusiness] = useState<Business>('field')
  const [preset, setPreset] = useState<Preset>('all')
  const [enabled, setEnabled] = useState<readonly SystemModule[]>(presets.all)
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState(false)

  function selectPreset(value: Preset) {
    setPreset(value)
    setEnabled(presets[value])
  }

  function requestSystem() {
    const selected = enabled.map((module) => t('modules.' + module))
    const details = [
      t('draftBusiness', { business: name.trim() || t('businessNames.' + business) }),
      t('draftType', { type: t('businesses.' + business) }),
      t('draftPreset', { preset: t('presets.' + preset) }),
      selected.length ? t('draftModules', { modules: selected.join(', ') }) : '',
    ]
    onRequest({ text: details.filter(Boolean).join('\n'), modules: selected })
  }

  return (
    <section className="portfolio-container builder-section" id="system" aria-labelledby="builder-title">
      <div className="builder-copy">
        <h2 id="builder-title" data-motion>{t('buildTitle')}</h2>
        <p data-motion>{t('buildIntro')}</p>
        <ol className="builder-steps">
          <li data-motion>
            <fieldset><legend>{t('businessStep')}</legend><div className="chip-list">
              {businesses.map((type) => <Chip key={type} selected={business === type} onClick={() => setBusiness(type)}>{t('businesses.' + type)}</Chip>)}
            </div></fieldset>
          </li>
          <li data-motion>
            <fieldset><legend>{t('presetStep')}</legend><div className="chip-list">
              {(Object.keys(presets) as Preset[]).map((value) => <Chip key={value} selected={preset === value} onClick={() => selectPreset(value)}>{t('presets.' + value)}</Chip>)}
            </div></fieldset>
          </li>
          <li data-motion>
            <fieldset><legend>{t('modulesStep')}</legend><div className="chip-list">
              {modules.map((module) => <Chip key={module} selected={enabled.includes(module)} onClick={() => {
                setEnabled((previous) => previous.includes(module) ? previous.filter((value) => value !== module) : [...previous, module])
              }}>{t('modules.' + module)}</Chip>)}
            </div></fieldset>
          </li>
          <li data-motion>
            <label htmlFor="builder-name">{t('nameStep')}</label>
            <input id="builder-name" maxLength={45} value={name} onChange={(event) => setName(event.target.value)}
              placeholder={t('businessNames.' + business)} />
          </li>
        </ol>
        <a href="#contact" className="portfolio-button" data-motion onClick={requestSystem}>{t('requestSystem')}</a>
      </div>
      <div className="builder-preview" data-motion="scale">
        <div className="preview-modes" role="group" aria-label={t('previewMode')}>
          <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>{t('desktop')}</button>
          <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>{t('mobile')}</button>
        </div>
        <SystemPreview name={name} business={business} enabled={enabled} mobile={mobile} />
      </div>
    </section>
  )
}
