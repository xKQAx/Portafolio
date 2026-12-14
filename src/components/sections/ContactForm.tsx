import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { contactInfo, formspreeEndpoint } from '../../config/site'
import { Chip } from '../ui/Chip'

const interests = ['system', 'web', 'support'] as const
type Interest = typeof interests[number]
const messageLimit = 500

export function ContactForm({ draft }: { draft?: string }) {
  const { t } = useTranslation()
  const [message, setMessage] = useState('')
  const [selected, setSelected] = useState<Interest[]>([])
  const [systemInterest, setSystemInterest] = useState<boolean | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'mail'>('idle')
  const [emailInvalid, setEmailInvalid] = useState(false)

  const text = draft
    ? [draft, message].filter(Boolean).join('\n\n')
    : message
  const includeSystem = systemInterest ?? Boolean(draft)
  const currentInterests = includeSystem ? ['system', ...selected] : selected

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const categories = currentInterests.map((interest) => t('redesign.interests.' + interest)).join(', ')
    data.set('message', text.trim())
    data.set('interests', categories)

    if (!formspreeEndpoint) {
      const subject = t('redesign.emailSubject')
      const body = [
        t('contact.form.name') + ': ' + data.get('name'),
        t('contact.form.email') + ': ' + data.get('email'),
        categories && t('redesign.interestLabel') + ': ' + categories,
        '',
        text.trim(),
      ].join('\n')
      setStatus('mail')
      window.location.href = 'mailto:' + contactInfo.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(formspreeEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      setStatus(response.ok ? 'success' : 'error')
      if (response.ok) {
        form.reset()
        setMessage('')
        setSelected([])
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="portfolio-contact-form" data-motion="scale" onSubmit={submit} aria-label={t('redesign.contactNav')}>
      <div className="contact-field" data-motion>
        <label htmlFor="contact-name">{t('contact.form.name')}</label>
        <input id="contact-name" name="name" autoComplete="name" placeholder={t('contact.form.namePlaceholder')} required />
      </div>
      <div className="contact-field" data-motion>
        <label htmlFor="contact-email">{t('contact.form.email')}</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" placeholder={t('contact.form.emailPlaceholder')}
          required aria-invalid={emailInvalid || undefined} aria-describedby={emailInvalid ? 'email-error' : undefined}
          onInvalid={() => setEmailInvalid(true)} onChange={() => setEmailInvalid(false)} />
        {emailInvalid && <p id="email-error" className="field-error">{t('redesign.invalidEmail')}</p>}
      </div>
      <div className="contact-field" data-motion>
        <label htmlFor="contact-message">{t('redesign.messageLabel')}</label>
        {draft && <pre className="form-draft">{draft}</pre>}
        <textarea id="contact-message" name="message" rows={4} maxLength={messageLimit} required={!draft}
          aria-describedby="message-count" placeholder={t('contact.form.messagePlaceholder')} value={message}
          onChange={(event) => setMessage(event.target.value)} />
        <small id="message-count" className="message-count">{message.length} / {messageLimit}</small>
      </div>
      <fieldset className="contact-interests">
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
      <button className="portfolio-button" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
      </button>
      <p className="form-note" role="status">
        {status === 'success' && t('contact.form.success')}
        {status === 'error' && t('contact.form.error')}
        {status === 'mail' && t('redesign.mailReady')}
        {(status === 'idle' || status === 'sending') && !formspreeEndpoint && t('redesign.mailNote')}
      </p>
    </form>
  )
}
