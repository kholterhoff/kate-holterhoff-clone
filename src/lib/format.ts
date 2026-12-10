/**
 * Formatting and sanitizing helpers shared by pages and components.
 */

/** "May 1, 2026" for an ISO date or timestamp; a bare year ("2024") is returned as is. */
export function formatDate(date: string): string {
  if (/^\d{4}$/.test(date)) return date
  const time = Date.parse(date)
  if (Number.isNaN(time)) return ''
  return new Date(time).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/**
 * Returns the URL only if it is an absolute http(s) or site-relative link.
 * Links from RSS feeds and OpenAlex end up in href attributes, so anything
 * else (javascript:, data:, and so on) is dropped rather than rendered.
 */
export function safeHref(url: string | undefined | null): string | undefined {
  if (!url) return undefined
  const trimmed = url.trim()
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed
  try {
    const { protocol } = new URL(trimmed)
    return protocol === 'https:' || protocol === 'http:' ? trimmed : undefined
  } catch {
    return undefined
  }
}

/** JSON for an inline <script type="application/ld+json">, with "<" escaped so it can't close the tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
