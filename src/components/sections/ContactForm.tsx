import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { portfolioContactUrl, formspreeEndpoint } from '../../config/site'
import { contactLimits, createContactEmail, interests } from '../../lib/contactEmail'
import type { ContactSubmission, Interest } from '../../lib/contactEmail'
import { Chip } from '../ui/Chip'
import { ManualContact } from './ManualContact'

const endpoint = portfolioContactUrl || formspreeEndpoint

export function ContactForm({ draft, onSent }: { draft?: string; onSent: () => void }) {
  const { t, i18n } = useTranslation()
  const [message, setMessage] = useState('')
  const [selected, setSelected] = useState<Interest[]>([])
  const [systemInterest, setSystemInterest] = useState<boolean | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'manual'>('idle')
  const [manual, setManual] = useState<ContactSubmission | null>(null)
  const [emailInvalid, setEmailInvalid] = useState(false)
  const [messageInvalid, setMessageInvalid] = useState(false)
  const sending = useRef(false)
  const messageInput = useRef<HTMLTextAreaElement>(null)
  const submitButton = useRef<HTMLButtonElement>(null)
  const manualHeading = useRef<HTMLHeadingElement>(null)

  const text = message.trim() || draft?.trim()
  const includeSystem = systemInterest ?? Boolean(draft)
  const currentInterests: Interest[] = includeSystem ? ['system', ...selected] : selected
  const notice = status === 'success' || status === 'error' ? status : undefined

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    if (!name) {
      const input = form.elements.namedItem('name') as HTMLInputElement
      input.setCustomValidity(t('redesign.contactNameRequired'))
      input.reportValidity()
      return
    }
    if (!text) {
      setMessageInvalid(true)
      messageInput.current?.focus()
      return
    }
    const submission: ContactSubmission = {
      locale: i18n.resolvedLanguage === 'en' ? 'en' : 'es',
      name,
      email: String(data.get('email')).trim(),
      message: message.trim(),
      draft: draft?.trim() ?? '',
      interests: currentInterests,
    }
    if (!endpoint) {
      setManual(submission)
      setStatus('manual')
      return
    }

    sending.current = true
    setStatus('sending')
    setManual(null)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 32_000)
    try {
      if (portfolioContactUrl) {
        const response = await fetch(portfolioContactUrl, {
          method: 'POST',
          credentials: 'omit',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...submission, website: String(data.get('_gotcha') ?? '') }),
          signal: controller.signal,
        })
        if (!response.ok || (await response.json())?.ok !== true) {
          throw new Error('Delivery unconfirmed')
        }
      } else {
        const email = createContactEmail(submission)
        data.set('name', submission.name)
        data.set('email', submission.email)
        data.set('message', email.text)
        data.set('subject', email.subject)
        data.set('interests', email.categories)
        const response = await fetch(formspreeEndpoint, {
          method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: controller.signal,
        })
        if (!response.ok) throw new Error('Delivery unconfirmed')
      }
      setStatus('success')
      form.reset()
      setMessage('')
      setSelected([])
      setSystemInterest(null)
      onSent()
    } catch {
      setStatus('error')
      setManual(submission)
    } finally {
      window.clearTimeout(timeout)
      sending.current = false
    }
  }

  return (
    <form className="portfolio-contact-form" data-motion="scale" onSubmit={submit} aria-label={t('redesign.contactNav')}>
      <div className="contact-field" data-motion>
        <label htmlFor="contact-name">{t('contact.form.name')}</label>
        <input id="contact-name" name="name" autoComplete="name" placeholder={t('contact.form.namePlaceholder')}
          required maxLength={contactLimits.name} disabled={status === 'sending'}
          onInput={(event) => event.currentTarget.setCustomValidity('')} />
      </div>
      <div className="contact-field" data-motion>
        <label htmlFor="contact-email">{t('contact.form.email')}</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" placeholder={t('contact.form.emailPlaceholder')}
          required maxLength={contactLimits.email} disabled={status === 'sending'} aria-invalid={emailInvalid || undefined} aria-describedby={emailInvalid ? 'email-error' : undefined}
          onInvalid={() => setEmailInvalid(true)} onChange={() => setEmailInvalid(false)} />
        {emailInvalid && <p id="email-error" className="field-error">{t('redesign.invalidEmail')}</p>}
      </div>
      <div className="contact-field" data-motion>
        <label htmlFor="contact-message">{t('redesign.messageLabel')}</label>
        {draft && <pre className="form-draft">{draft}</pre>}
        <textarea ref={messageInput} id="contact-message" name="message" rows={4} maxLength={contactLimits.message} required={!draft}
          disabled={status === 'sending'} aria-describedby={messageInvalid && !text ? 'message-count message-error' : 'message-count'}
          aria-invalid={messageInvalid && !text || undefined} placeholder={t('contact.form.messagePlaceholder')} value={message}
          onChange={(event) => { setMessage(event.target.value); setMessageInvalid(false) }} />
        {messageInvalid && !text && <p id="message-error" className="field-error">{t('redesign.contactWhitespace')}</p>}
        <small id="message-count" className="message-count">{message.length} / {contactLimits.message}</small>
      </div>
      <fieldset className="contact-interests" disabled={status === 'sending'}>
        <legend>{t('redesign.interestLabel')}</legend>
        <div className="chip-list">
          {interests.map((interest) => <Chip key={interest} selected={currentInterests.includes(interest)} onClick={() => {
            if (interest === 'system') {
              setSystemInterest(!includeSystem)
              return
            }
            setSelected((previous) => previous.includes(interest) ? previous.filter((value) => value !== interest) : [...previous, interest])
          }}>{t('redesign.interests.' + interest)}</Chip>)}
        </div>
      </fieldset>
      <input type="text" name="_gotcha" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button ref={submitButton} className="portfolio-button" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? t('contact.form.sending') : t(endpoint ? 'contact.form.submit' : 'redesign.prepareMail')}
      </button>
      <p className="form-note" role="status">
        {status === 'manual' && t('redesign.mailReady')}
        {status === 'idle' && !endpoint && t('redesign.mailNote')}
      </p>
      {manual && <ManualContact submission={manual} headingRef={manualHeading} />}
      {createPortal(
        <div className="contact-notice" data-variant={notice}>
          {notice && <span className="contact-notice-icon" aria-hidden="true">{notice === 'success' ? '✓' : '!'}</span>}
          <div>
            <p role="status" aria-atomic="true">
              {notice === 'success' && <><strong>{t('contact.form.sentTitle')}</strong>{t('contact.form.success')}</>}
              {notice === 'error' && <><strong>{t('contact.form.unconfirmedTitle')}</strong>{t('redesign.deliveryUnconfirmed')}</>}
            </p>
            {notice === 'error' && (
              <button type="button" className="contact-notice-action" onClick={() => {
                setStatus('idle')
                manualHeading.current?.focus()
              }}>{t('contact.form.viewDraft')}</button>
            )}
          </div>
          {notice && (
            <button type="button" className="contact-notice-close" aria-label={t('contact.form.dismissNotice')}
              onClick={() => {
                setStatus('idle')
                submitButton.current?.focus({ preventScroll: true })
              }}>
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>,
        document.body,
      )}
    </form>
  )
}
