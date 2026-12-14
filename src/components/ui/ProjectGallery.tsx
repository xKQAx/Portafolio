import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ProjectCapture } from '../../config/projects'
import { PreviewChrome } from './PreviewChrome'

export function ProjectGallery({ captures, project, browserLabel }: {
  captures: readonly ProjectCapture[]
  project: string
  browserLabel: string
}) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  const [selected, setSelected] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const strip = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const current = captures[selected]
  const label = t('captureLabels.' + current.id)
  const imageLabel = t('captureAlt', { project, page: label })

  function step(offset: number) {
    setSelected((index) => (index + offset + captures.length) % captures.length)
  }

  useEffect(() => {
    const row = strip.current
    const active = row?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
    if (!row || !active) return
    const bounds = row.getBoundingClientRect()
    const item = active.getBoundingClientRect()
    if (item.left < bounds.left) row.scrollLeft -= bounds.left - item.left + 4
    if (item.right > bounds.right) row.scrollLeft += item.right - bounds.right + 4
  }, [selected])

  const controls = (
    <>
      <button className="gallery-icon" type="button" onClick={() => step(-1)} aria-label={t('previousCapture')}>‹</button>
      <button className="gallery-icon" type="button" onClick={() => step(1)} aria-label={t('nextCapture')}>›</button>
    </>
  )

  return (
    <div className="project-gallery">
      <div className="gallery-thumbnails" ref={strip} role="group" aria-label={t('viewsLabel')}>
        {captures.map(({ id, thumbnail }, index) => (
          <button key={id} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <img src={thumbnail} alt="" width={320} height={180} loading="lazy" decoding="async" />
            <span>{t('captureLabels.' + id)}</span>
          </button>
        ))}
      </div>
      <figure>
        <figcaption className="gallery-caption">
          <span className="capture-current" aria-live="polite">
            <strong>{label}</strong>
            <span>{selected + 1} / {captures.length}</span>
          </span>
          <div className="capture-actions">
            <button type="button" className="gallery-expand" onClick={() => {
              setExpanded(true)
              dialog.current?.showModal()
              closeButton.current?.focus()
            }}>{t('expandCapture')}</button>
            {controls}
          </div>
        </figcaption>
        <div className="gallery-window">
          <PreviewChrome label={browserLabel}>
            <div className="capture-scroll" key={current.id} role="region" tabIndex={0} aria-label={imageLabel}>
              <img className="capture-image" src={current.full}
                srcSet={current.compact + ' 720w, ' + current.full + ' ' + current.width + 'w'}
                sizes="auto, (max-width: 760px) calc(100vw - 56px), (max-width: 1440px) 83vw, 1192px"
                width={current.width} height={current.height} alt={imageLabel} loading="lazy" decoding="async" />
            </div>
          </PreviewChrome>
        </div>
      </figure>
      <dialog className="capture-dialog" ref={dialog} aria-label={project} onClose={() => {
        setExpanded(false)
        setZoomed(false)
      }}
        onKeyDown={(event) => {
          if (zoomed && event.target instanceof Element && event.target.closest('.capture-dialog-scroll')) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            step(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}>
        <div className="capture-dialog-bar">
          <p aria-live="polite"><strong>{label}</strong> <span>{selected + 1} / {captures.length}</span></p>
          <div className="capture-actions">
            {controls}
            <button className="gallery-expand" type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
              {t(zoomed ? 'fitCapture' : 'zoomCapture')}
            </button>
            <button className="gallery-icon" type="button" ref={closeButton} aria-label={t('closeCapture')} onClick={() => dialog.current?.close()}>×</button>
          </div>
        </div>
        <div className="capture-dialog-scroll" key={current.id} data-zoomed={zoomed} role="region" tabIndex={0} aria-label={imageLabel}>
          {expanded && <img src={current.full} width={current.width} height={current.height} alt={imageLabel} decoding="async" />}
        </div>
      </dialog>
    </div>
  )
}
