import { appendFileSync } from 'node:fs'
import process from 'node:process'

const site = 'https://opmypacificgroup.com/'

function permitsPortfolio(headers, origin) {
  if (headers.has('x-frame-options')) return false
  const policies = headers.get('content-security-policy')?.split(',') ?? []
  const ancestors = policies.flatMap((policy) => {
    const directive = policy.split(';').find((value) => /^frame-ancestors\s/i.test(value.trim()))
    return directive ? [directive.trim().split(/\s+/).slice(1)] : []
  })
  return ancestors.length > 0 && ancestors.every((sources) => sources.includes(origin))
}

let enabled = false
try {
  const origin = new URL(process.env.VITE_SITE_URL || 'https://xkqax.github.io/Portafolio/').origin
  const response = await fetch(site, {
    method: 'HEAD',
    signal: AbortSignal.timeout(5000),
    cache: 'no-store',
  })
  enabled = response.ok && new URL(response.url).origin === new URL(site).origin
    && permitsPortfolio(response.headers, origin)
} catch (error) {
  console.warn('Could not verify OPMY embed policy:', error.message)
}

if (process.env.GITHUB_ENV) {
  appendFileSync(process.env.GITHUB_ENV, 'VITE_OPMY_EMBED_ENABLED=' + enabled + '\n')
}
console.log(enabled ? 'OPMY permits the portfolio iframe.' : 'OPMY screenshots will be used for this build.')
