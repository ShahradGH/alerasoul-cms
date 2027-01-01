export interface MediaLike {
  url?: string | null
  filename?: string | null
  prefix?: string | null
  alt?: string | null
}

const VALID_SILO_R2_KEY_RE =
  /^(?:wp-content\/uploads\/\d{4}\/\d{2}\/)?(?:0\d{2}|idea-\d{1,3})-([A-Za-z0-9._-]+)$/i
const MASKED_MEDIA_PATH_RE = /^\/api\/media\/file\/r2-([A-Za-z0-9_-]+)\/([^/]+)$/
const INLINE_WP_SILO_URL_RE =
  /(?:https?:\/\/alerasoul\.net)?\/wp-content\/uploads\/(\d{4}\/\d{2}\/(?:0\d{2}|idea-\d{1,3})-[A-Za-z0-9._%-]+)/gi
const INLINE_API_SILO_URL_RE =
  /(?:https?:\/\/alerasoul\.net)?\/api\/media\/file\/((?:0\d{2}|idea-\d{1,3})-[A-Za-z0-9._%-]+)(?:\?prefix=([^"'\s&<>]+))?/gi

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

export function encodeSiloCleanMediaPath(r2Key: string): string | null {
  const cleanKey = String(r2Key || '').replace(/^\/+/, '')
  if (!cleanKey || cleanKey.includes('..')) return null
  const match = cleanKey.match(VALID_SILO_R2_KEY_RE)
  if (!match || !match[1]) return null
  const cleanSuffix = match[1].replace(/^\/+/, '')
  if (!cleanSuffix || cleanSuffix.includes('/') || cleanSuffix.includes('..')) return null
  const token = toBase64Url(cleanKey)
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
  if (!decodedKey || decodedKey.includes('..')) {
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

  const step1 = html.replace(INLINE_WP_SILO_URL_RE, (fullMatch, rawRel: string) => {
    try {
      const decodedRel = decodeURIComponent(rawRel)
      return encodeSiloCleanMediaPath(`wp-content/uploads/${decodedRel}`) || fullMatch
    } catch {
      return fullMatch
    }
  })

  return step1.replace(
    INLINE_API_SILO_URL_RE,
    (fullMatch, rawFilename: string, rawPrefix?: string) => {
      try {
        const decodedFilename = decodeURIComponent(rawFilename)
        const decodedPrefix = rawPrefix ? decodeURIComponent(rawPrefix).replace(/^\/+|\/+$/g, '') : ''
        const fullKey = decodedPrefix ? `${decodedPrefix}/${decodedFilename}` : decodedFilename
        return encodeSiloCleanMediaPath(fullKey) || fullMatch
      } catch {
        return fullMatch
      }
    },
  )
}

export function resolveMediaPublicUrl(media: MediaLike | number | string | null | undefined): string | null {
  if (!media || typeof media === 'number' || typeof media === 'string') return null
  if (media.prefix && media.prefix.startsWith('wp-content/uploads') && media.filename) {
    const fullKey = `${media.prefix.replace(/^\/+|\/+$/g, '')}/${media.filename}`
    const masked = encodeSiloCleanMediaPath(fullKey)
    if (masked) return masked
    return `/${fullKey}`
  }
  if (media.filename) {
    const masked = encodeSiloCleanMediaPath(media.filename)
    if (masked) return masked
  }
  if (media.url) {
    const wpMatch = media.url.match(/^\/wp-content\/uploads\/(\d{4}\/\d{2}\/[^/?#]+)$/)
    if (wpMatch) {
      try {
        const decoded = decodeURIComponent(wpMatch[1])
        const masked = encodeSiloCleanMediaPath(`wp-content/uploads/${decoded}`)
        if (masked) return masked
      } catch {
        // fall through
      }
    }
    const apiMatch = media.url.match(/^\/api\/media\/file\/([^/?#]+)(?:\?prefix=([^&#]+))?$/)
    if (apiMatch) {
      try {
        const decodedFile = decodeURIComponent(apiMatch[1])
        const decodedPrefix = apiMatch[2] ? decodeURIComponent(apiMatch[2]).replace(/^\/+|\/+$/g, '') : ''
        const fullKey = decodedPrefix ? `${decodedPrefix}/${decodedFile}` : decodedFile
        const masked = encodeSiloCleanMediaPath(fullKey)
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

export function formatUtcShortDate(isoDate: string | null | undefined): string {
  if (!isoDate) return ''
  const d = new Date(isoDate)
  if (Number.isNaN(d.getTime())) return ''
  const day = d.getUTCDate()
  const month = d.toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })
  const year = d.getUTCFullYear()
  return `${day} ${month} ${year}`
}

function normaliseTitleForCompare(input: string): string {
  return String(input || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/[^a-z0-9]+/gi, ' ')
    .trim()
    .toLowerCase()
}

/**
 * Masks Silo media URLs and guarantees single-H1 semantic hygiene by demoting
 * embedded <h1> headings inside article body HTML to <h2> and removing a
 * redundant leading heading when it duplicates the article title.
 */
export function normaliseArticleBodyHtml(html: string, postTitle?: string): string {
  if (!html || typeof html !== 'string') return html
  let out = maskSiloMediaUrlsInHtml(html)

  // Demote any embedded <h1> tags to <h2> so the page keeps strictly one <h1>
  out = out.replace(/<h1(\s[^>]*)?>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>')

  if (postTitle) {
    const normTitle = normaliseTitleForCompare(postTitle)
    const leadingH2 = out.match(/^\s*<h2(?:\s[^>]*)?>([\s\S]*?)<\/h2>\s*/i)
    if (leadingH2) {
      const normH2 = normaliseTitleForCompare(leadingH2[1])
      if (
        normH2 &&
        normTitle &&
        (normH2 === normTitle || normH2.startsWith(normTitle.slice(0, 36)) || normTitle.startsWith(normH2.slice(0, 36)))
      ) {
        out = out.slice(leadingH2[0].length)
      }
    }
  }

  return out
}
