export const interests = ['system', 'web', 'support'] as const
export type Interest = (typeof interests)[number]

export const contactLimits = { name: 100, email: 254, message: 500, draft: 1400 }

export type ContactSubmission = {
  locale: 'es' | 'en'
  name: string
  email: string
  message: string
  draft: string
  interests: Interest[]
}

const emailPattern = /^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/u

export function isContactEmail(value: unknown): value is string {
  return typeof value === 'string' && value.length <= contactLimits.email && emailPattern.test(value)
}

export function parseContactSubmission(body: unknown): ContactSubmission | null {
  if (!body || typeof body !== 'object') return null
  const { locale, name, email, message, draft, interests: options } = body as Record<string, unknown>
  if (locale !== 'es' && locale !== 'en') return null
  if (typeof name !== 'string' || !name.trim() || name.length > contactLimits.name || /[\r\n]/.test(name)) return null
  if (typeof email !== 'string' || !isContactEmail(email.trim())) return null
  if (typeof message !== 'string' || message.length > contactLimits.message) return null
  if (typeof draft !== 'string' || draft.length > contactLimits.draft || (!message.trim() && !draft.trim())) return null
  if (!Array.isArray(options) || options.length > interests.length || !options.every((option) => interests.includes(option))) return null
  return { locale, name: name.trim(), email: email.trim(), message: message.trim(), draft: draft.trim(), interests: [...new Set<Interest>(options)] }
}

const copy = {
  es: {
    title: 'Consulta sobre un proyecto', name: 'Nombre', email: 'Correo de respuesta',
    interests: 'Me interesa', message: 'Mensaje', draft: 'Configuración solicitada',
    footer: 'Desde el portafolio de Santiago Cacua',
    options: { system: 'Sistema a la medida', web: 'Página web', support: 'Soporte y mejoras' },
  },
  en: {
    title: 'Project inquiry', name: 'Name', email: 'Reply email',
    interests: 'Interested in', message: 'Message', draft: 'Requested configuration',
    footer: 'From Santiago Cacua’s portfolio',
    options: { system: 'Custom system', web: 'Website', support: 'Support and improvements' },
  },
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

export function createContactEmail(submission: ContactSubmission) {
  const labels = copy[submission.locale]
  const categories = submission.interests.map((interest) => labels.options[interest]).join(' · ')
  const details = [[labels.name, submission.name], [labels.email, submission.email]]
  if (categories) details.push([labels.interests, categories])

  const sections = [[labels.message, submission.message], [labels.draft, submission.draft]]
    .filter(([, value]) => value)
  const text = [
    'KQA · ' + labels.title,
    '────────────────────────',
    ...details.map(([label, value]) => label + ': ' + value),
    ...sections.flatMap(([label, value]) => ['', label.toLocaleUpperCase(submission.locale), value]),
    '',
    '────────────────────────',
    labels.footer,
  ].join('\n')
  const rows = details.map(([label, value]) =>
    '<tr><td style="padding:4px 0 8px;overflow-wrap:anywhere"><strong style="display:block;color:#405572;font-size:12px">' +
    escapeHtml(label) + '</strong>' + escapeHtml(value) + '</td></tr>',
  ).join('')
  const blocks = sections.map(([label, value]) =>
    '<h2 style="margin:24px 0 8px;font-size:16px;color:#142944">' + escapeHtml(label) + '</h2>' +
    '<p style="margin:0;padding:12px 16px;background:#edf4ff;border-left:3px solid #4086e7;overflow-wrap:anywhere">' +
    escapeHtml(value).replace(/\r\n|\r|\n/g, '<br>') + '</p>',
  ).join('')
  const html = '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#edf2f9;color:#142944;font:15px/1.6 Arial,sans-serif">' +
    '<tr><td align="center" style="padding:16px 8px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#ffffff;text-align:left;border:1px solid #d5dfed">' +
    '<tr><td style="background:#132743;color:#fff;padding:16px 22px"><strong style="color:#94c6ff">KQA</strong>' +
    '<h1 style="font-size:22px;line-height:1.3;margin:6px 0 0;color:#fff">' + escapeHtml(labels.title) + '</h1></td></tr>' +
    '<tr><td style="padding:20px 22px"><table role="presentation" cellspacing="0" cellpadding="0" style="font:inherit;text-align:left">' +
    rows + '</table>' + blocks + '</td></tr><tr><td style="border-top:1px solid #d5dfed;padding:12px 22px;color:#405572;font-size:12px">' +
    escapeHtml(labels.footer) + '</td></tr></table></td></tr></table>'
  return { subject: 'KQA · ' + labels.title, text, html, categories }
}
