import { useState } from 'react'
import type { Ref } from 'react'
import { useTranslation } from 'react-i18next'
import { contactInfo } from '../../config/site'
import { createContactEmail } from '../../lib/contactEmail'
import type { ContactSubmission } from '../../lib/contactEmail'

export function ManualContact({ submission, headingRef }: { submission: ContactSubmission; headingRef: Ref<HTMLHeadingElement> }) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  const [copied, setCopied] = useState<'html' | 'text' | 'error'>()
  const { subject, text, html } = createContactEmail(submission)
  const mailto = 'mailto:' + contactInfo.email + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(text.replaceAll('\n', '\r\n'))

  async function copyEmail() {
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([text], { type: 'text/plain' }),
      })])
      setCopied('html')
    } catch {
      try {
        await navigator.clipboard.writeText(text)
        setCopied('text')
      } catch {
        setCopied('error')
      }
    }
  }

  return (
    <section className="manual-contact" aria-labelledby="manual-contact-title">
      <h3 id="manual-contact-title" ref={headingRef} tabIndex={-1}>{t('manualMailTitle')}</h3>
      <p>{t('manualMailIntro')}</p>
      <iframe title={t('mailPreview')} sandbox=""
        srcDoc={'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0">' + html + '</body>'}
      />
      <div className="manual-contact-actions">
        <a className="portfolio-button" href={mailto} onClick={copyEmail}>{t('copyAndOpenMail')}</a>
        {(copied === 'error' || copied === 'text') && (
          <button className="portfolio-button button-outline" type="button" onClick={copyEmail}>{t('copyFormattedMail')}</button>
        )}
      </div>
      <p className="form-note" role="status">
        {copied === 'html' && t('copiedFormattedMail')}
        {copied === 'text' && t('copiedPlainMail')}
        {copied === 'error' && t('copyMailError')}
      </p>
    </section>
  )
}
