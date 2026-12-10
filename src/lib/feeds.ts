/**
 * Server-side RSS readers for Kate's RedMonk blog and The MonkCast.
 *
 * Feeds are fetched directly (no third-party RSS-to-JSON proxy) and cached by
 * Next's data cache for an hour. On any failure they return an empty list so a
 * page never breaks because a feed is down.
 */

import type { MediaItem } from '@/components/MediaGrid'
import { safeHref } from '@/lib/format'

const REDMONK_FEED_URL = 'https://redmonk.com/kholterhoff/feed/'
const MONKCAST_FEED_URL = 'https://api.riverside.fm/hosting/tBthkY3f.rss'
const REVALIDATE_SECONDS = 3600
const FETCH_TIMEOUT_MS = 8000

export interface FeedPost {
  title: string
  link: string
  date: string
  summary: string
  /** First image in the post body (the post's header image), served over https. */
  image?: string
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  mdash: '—',
  ndash: '–',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
}

function decodeEntities(text: string): string {
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
    if (code.startsWith('#x') || code.startsWith('#X')) {
      return String.fromCodePoint(Number.parseInt(code.slice(2), 16))
    }
    if (code.startsWith('#')) {
      return String.fromCodePoint(Number.parseInt(code.slice(1), 10))
    }
    return ENTITIES[code.toLowerCase()] ?? match
  })
}

function readTag(xml: string, tag: string): string {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i'))
  if (!match) return ''
  const cdata = match[1].match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/)
  return cdata ? cdata[1] : decodeEntities(match[1])
}

function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function firstImage(html: string): string | undefined {
  const src = html.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1]
  if (!src) return undefined
  return decodeEntities(src).replace(/^http:\/\//, 'https://')
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text
  return `${text.slice(0, max).replace(/\s+\S*$/, '')}…`
}

function toIsoDate(pubDate: string): string {
  const time = Date.parse(pubDate)
  return Number.isNaN(time) ? '' : new Date(time).toISOString()
}

async function fetchFeed(url: string): Promise<string[]> {
  const response = await fetch(url, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { Accept: 'application/rss+xml, application/xml;q=0.9, */*;q=0.8' },
  })

  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`)
  }

  const xml = await response.text()
  return xml.match(/<item>[\s\S]*?<\/item>/g) ?? []
}

export async function getRedMonkPosts(limit = 10): Promise<FeedPost[]> {
  try {
    const items = await fetchFeed(REDMONK_FEED_URL)
    return items
      .map((item) => ({
        title: stripHtml(readTag(item, 'title')),
        link: safeHref(readTag(item, 'link')) ?? '',
        date: toIsoDate(readTag(item, 'pubDate')),
        summary: truncate(stripHtml(readTag(item, 'description')).replace(/\s*\[…\]\s*$/, ''), 220),
        image: firstImage(readTag(item, 'content:encoded') || readTag(item, 'description')),
      }))
      .filter((post) => post.title && post.link)
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .slice(0, limit)
  } catch (error) {
    console.error('Failed to load RedMonk posts:', error)
    return []
  }
}

/** Show-notes link on redmonk.com, e.g. https://redmonk.com/videos/roy-derks/ */
function findShowNotesUrl(description: string): string | undefined {
  const matches = description.match(/https?:\/\/redmonk\.com\/videos\/[a-z0-9-]+\/?/gi)
  return matches?.[0]
}

/**
 * Cover image for a MonkCast episode, read from the og:image of its show-notes
 * page on redmonk.com (the same approach as monkcast.com). Only RedMonk-hosted
 * images are returned, since next.config.js allows only that host.
 */
async function getShowNotesImage(url: string): Promise<string | undefined> {
  if (!/^https:\/\/redmonk\.com\/videos\//.test(url)) return undefined
  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: { Accept: 'text/html' },
    })
    if (!response.ok) return undefined
    const html = await response.text()
    const src =
      html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i)?.[1] ??
      html.match(/<meta\s+content=["']([^"']+)["']\s+property=["']og:image["']/i)?.[1]
    if (!src) return undefined
    const image = decodeEntities(src).replace(/^http:\/\//, 'https://')
    return image.startsWith('https://redmonk.com/wp-content/uploads/') ? image : undefined
  } catch {
    return undefined
  }
}

/** MonkCast episodes that Kate hosts or appears in, with cover images when available. */
export async function getMonkCastEpisodes(limit = 8, { withImages = false } = {}): Promise<FeedPost[]> {
  try {
    const items = await fetchFeed(MONKCAST_FEED_URL)
    const episodes = items
      .map((item) => {
        const description = readTag(item, 'description')
        return {
          title: stripHtml(readTag(item, 'title')),
          link: findShowNotesUrl(description) ?? safeHref(readTag(item, 'link')) ?? 'https://monkcast.com/',
          date: toIsoDate(readTag(item, 'pubDate')),
          summary: truncate(stripHtml(description).split('Show notes:')[0].trim(), 240),
          featuresKate: /Holterhoff/i.test(description),
        }
      })
      .filter((episode) => episode.featuresKate && episode.title)
      .slice(0, limit)
      .map(({ featuresKate: _featuresKate, ...episode }): FeedPost => episode)
    if (!withImages) return episodes
    return Promise.all(episodes.map(async (episode) => ({ ...episode, image: await getShowNotesImage(episode.link) })))
  } catch (error) {
    console.error('Failed to load MonkCast episodes:', error)
    return []
  }
}

/** A MonkCast episode as a card on the homepage or /speaking. */
export function episodeToMediaItem(episode: FeedPost): MediaItem {
  return { title: episode.title, url: episode.link, date: episode.date.slice(0, 10), image: episode.image }
}
