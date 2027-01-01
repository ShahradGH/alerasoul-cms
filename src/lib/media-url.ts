export interface MediaLike {
  url?: string | null
  filename?: string | null
  prefix?: string | null
  alt?: string | null
}

const SILO_FILENAME_RE = /^(?:0\d{2}|idea-\d{1,3})-(.+)$/i
const VALID_SILO_R2_KEY_RE = /^(?:0\d{2}|idea-\d{1,3})-([A-Za-z0-9._-]+)$/i
const MASKED_MEDIA_PATH_RE = /^\/api\/media\/file\/r2-([A-Za-z0-9_-]+)\/([^/]+)$/
const INLINE_SILO_MEDIA_URL_RE = /\/api\/media\/file\/((?:0\d{2}|idea-\d{1,3})-[A-Za-z0-9._%-]+)/gi

function toBase64Url(input: string): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(input, 'utf8').toString('base64url')
  }
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(token: string): string | null {
  try {
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(token, 'base64url').toString('utf8')
    }
    const base64 = token.replace(/-/g, '+').replace(/_/g, '/')
    const padLen = (4 - (base64.length % 4)) % 4
    const binary = atob(base64 + '='.repeat(padLen))
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }
    return new TextDecoder().decode(bytes)
  } catch {
    return null
  }
}

export function encodeSiloCleanMediaPath(filename: string): string | null {
  const match = String(filename || '').match(SILO_FILENAME_RE)
  if (!match || !match[1]) return null
  const cleanSuffix = match[1].replace(/^\/+/, '')
  if (!cleanSuffix || cleanSuffix.includes('/') || cleanSuffix.includes('..')) return null
  const token = toBase64Url(filename)
  return `/api/media/file/r2-${token}/${encodeURIComponent(cleanSuffix)}`
}

export function decodeSiloCleanMediaPath(
  pathname: string,
): { r2Key: string; cleanFilename: string } | null {
  const match = String(pathname || '').match(MASKED_MEDIA_PATH_RE)
  if (!match) return null
  const [, token, rawCleanName] = match
  let cleanFilename: string
  try {
    cleanFilename = decodeURIComponent(rawCleanName)
  } catch {
    return null
  }

  const decodedKey = fromBase64Url(token)
  if (!decodedKey || decodedKey.includes('..') || decodedKey.includes('/')) {
    return null
  }

  const keyMatch = decodedKey.match(VALID_SILO_R2_KEY_RE)
  if (!keyMatch || !keyMatch[1]) {
    return null
  }

  // Strictly require the clean public suffix to match the underlying key's stripped suffix
  if (keyMatch[1] !== cleanFilename) {
    return null
  }

  return { r2Key: decodedKey, cleanFilename }
}

export function maskSiloMediaUrlsInHtml(html: string): string {
  if (!html || typeof html !== 'string') return html
  return html.replace(INLINE_SILO_MEDIA_URL_RE, (fullMatch, rawFilename: string) => {
    let decodedFilename = rawFilename
    try {
      decodedFilename = decodeURIComponent(rawFilename)
    } catch {
      return fullMatch
    }
    return encodeSiloCleanMediaPath(decodedFilename) || fullMatch
  })
}

export function resolveMediaPublicUrl(media: MediaLike | number | string | null | undefined): string | null {
  if (!media || typeof media === 'number' || typeof media === 'string') return null
  if (media.prefix && media.prefix.startsWith('wp-content/uploads') && media.filename) {
    return `/${media.prefix.replace(/\/$/, '')}/${media.filename}`
  }
  if (media.filename) {
    const masked = encodeSiloCleanMediaPath(media.filename)
    if (masked) return masked
  }
  if (media.url) {
    const inlineMatch = media.url.match(/^\/api\/media\/file\/([^/?#]+)$/)
    if (inlineMatch) {
      try {
        const decoded = decodeURIComponent(inlineMatch[1])
        const masked = encodeSiloCleanMediaPath(decoded)
        if (masked) return masked
      } catch {
        // fall through to media.url
      }
    }
    return media.url
  }
  if (media.filename) return `/api/media/file/${encodeURIComponent(media.filename)}`
  return null
}

export function formatUtcEditorialDate(isoDate: string | null | undefined): string {
  if (!isoDate) return ''
  const d = new Date(isoDate)
  if (Number.isNaN(d.getTime())) return ''
  const day = d.getUTCDate()
  const month = d.toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })
  const year = d.getUTCFullYear()
  const hh = String(d.getUTCHours()).padStart(2, '0')
  const mm = String(d.getUTCMinutes()).padStart(2, '0')
  return `${day} ${month} ${year} at ${hh}:${mm} UTC`
}
