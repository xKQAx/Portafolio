import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { opmyCaptures, opmyCoverCompact } from '../../config/projects'
import { opmyUrl } from '../../config/site'
import { PreviewChrome } from '../ui/PreviewChrome'
import { ProjectGallery } from '../ui/ProjectGallery'

const previewUrl = import.meta.env.VITE_OPMY_PREVIEW_URL || opmyUrl
const canEmbed = Boolean(previewUrl) && (import.meta.env.VITE_OPMY_EMBED_ENABLED === 'true'
  || (import.meta.env.DEV && Boolean(import.meta.env.VITE_OPMY_PREVIEW_URL)))

export function OpmyShowcase() {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  const [mode, setMode] = useState<'live' | 'captures'>(canEmbed ? 'live' : 'captures')
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (mode !== 'live' || !previewUrl) return
    const origin = new URL(previewUrl, window.location.href).origin
    const timeout = window.setTimeout(() => {
      setStatus('unavailable')
      setMode('captures')
    }, import.meta.env.DEV ? 25000 : 12000)
    const ready = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.origin !== origin || event.data !== 'opmy:ready') return
      window.clearTimeout(timeout)
      setStatus('ready')
    }
    window.addEventListener('message', ready)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('message', ready)
    }
  }, [mode])

  function viewLive() {
    if (mode === 'live') return
    setStatus('loading')
    setMode('live')
  }

  return (
    <div className="opmy-showcase">
      <div className="opmy-showcase-bar">
        {canEmbed && <div className="capture-modes" role="group" aria-label={t('opmyPreviewMode')}>
          <button type="button" className="gallery-expand" aria-pressed={mode === 'live'} onClick={viewLive}>{t('liveWebsite')}</button>
          <button type="button" className="gallery-expand" aria-pressed={mode === 'captures'} onClick={() => setMode('captures')}>{t('screenCaptures')}</button>
        </div>}
        <a className="gallery-original" href={opmyUrl} target="_blank" rel="noopener noreferrer">{t('opmyLink')} ↗</a>
      </div>
      {status === 'unavailable' && <p className="opmy-status" role="status">{t('liveUnavailable')}</p>}
      {mode === 'live' ? (
        <div className="gallery-window">
          <PreviewChrome label="opmypacificgroup.com">
            <div className="opmy-frame-shell" aria-busy={status === 'loading'}>
              {status === 'loading' && <p className="opmy-loading" role="status"
                style={{ '--opmy-poster': 'url("' + opmyCoverCompact + '")' } as CSSProperties}><span>{t('liveLoading')}</span></p>}
              <iframe ref={frame} className="opmy-frame" title={t('opmyFrameTitle')} src={previewUrl}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" />
            </div>
          </PreviewChrome>
        </div>
      ) : <ProjectGallery captures={opmyCaptures} project="OPMY Pacific Group" browserLabel="opmypacificgroup.com" />}
    </div>
  )
}
