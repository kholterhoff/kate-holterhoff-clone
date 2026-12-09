#!/usr/bin/env node
/**
 * Rebuilds src/content/redmonk-videos.json from two RedMonk sources:
 *
 * - videos: every video on redmonk.com/video that Kate appears in, tagged by series
 * - appearances: Kate's guest spots and talks elsewhere, as collected on
 *   redmonk.com/blog/category/appearances/
 *
 * Each entry gets a cover image from its page's og:image.
 *
 *   node scripts/update-redmonk-videos.mjs
 *
 * MonkCast episodes are skipped because /speaking reads those live from the
 * MonkCast feed. Cover images come from each video page's og:image, the same
 * approach monkcast.com uses.
 */
import { writeFile } from 'node:fs/promises'

const VIDEOS_FEED = 'https://redmonk.com/videos/feed/'
const APPEARANCES_FEED = 'https://redmonk.com/blog/category/appearances/feed/'
const MONKCAST_FEED = 'https://api.riverside.fm/hosting/tBthkY3f.rss'
const OUT = new URL('../src/content/redmonk-videos.json', import.meta.url)
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible; kateholterhoff.com)' }

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' }
const decode = (text) =>
  text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
    if (/^#x/i.test(code)) return String.fromCodePoint(Number.parseInt(code.slice(2), 16))
    if (code.startsWith('#')) return String.fromCodePoint(Number.parseInt(code.slice(1), 10))
    return ENTITIES[code.toLowerCase()] ?? match
  })
const tag = (xml, name) => {
  const match = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'))
  if (!match) return ''
  const cdata = match[1].match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/)
  return cdata ? cdata[1] : decode(match[1])
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function get(url) {
  const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(20000) })
  return response.ok ? response.text() : null
}

/** Which group a video belongs to on /speaking. */
function seriesOf(title, categories) {
  if (/^the docs are in/i.test(title)) return 'docs-are-in'
  if (/quick\s*(\(?ish\)?\s*)?take|redmonk preview/i.test(title)) return 'quick-takes'
  // RedMonk files its own Conversations under "Appearances" in the videos feed.
  if (/redmonk conversation/i.test(title) || categories.includes('Appearances')) return 'conversations'
  if (/^what is/i.test(title)) return 'what-is'
  return 'other'
}

/**
 * Whether Kate is actually in a video: named in the abstract, or speaking or
 * introduced as a co-host in the transcript. Being the WordPress author
 * (dc:creator) or a passing mention ("my colleague Kate Holterhoff") doesn't count.
 */
function appearsIn(item) {
  const text = (name) => tag(item, name).replace(/<[^>]+>/g, ' ')
  if (/Holterhoff/i.test(text('title')) || /Holterhoff/i.test(text('description'))) return true
  return /Kate Holterhoff\s*(\(\d|:)|(here with|with me is|joined by) my [^.]{0,40}colleague,? (Dr\. )?Kate Holterhoff/i.test(
    decode(text('content:encoded')),
  )
}

/** Another analyst's solo video that only mentions Kate in passing. */
const isSomeoneElses = (title) =>
  !/Holterhoff/i.test(title) && /(James Governor|Stephen O.Grady|Rachel Stephens|Kelly Fitzpatrick) on /i.test(title)

async function ogImage(url) {
  await sleep(200)
  const html = (await get(url)) ?? ''
  const src =
    html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i)?.[1] ??
    html.match(/<meta\s+content=["']([^"']+)["']\s+property=["']og:image["']/i)?.[1]
  const image = src ? decode(src).replace(/^http:\/\//, 'https://') : undefined
  return image?.startsWith('https://redmonk.com/wp-content/uploads/') ? image : undefined
}

async function main() {
  const monkcast = (await get(MONKCAST_FEED)) ?? ''
  const monkcastLinks = new Set(monkcast.match(/https?:\/\/redmonk\.com\/videos\/[a-z0-9-]+\/?/gi)?.map((u) => u.replace(/\/?$/, '/')) ?? [])

  const videos = []
  for (let page = 1; ; page++) {
    const xml = await get(`${VIDEOS_FEED}?paged=${page}`)
    if (!xml) break
    for (const item of xml.match(/<item>[\s\S]*?<\/item>/g) ?? []) {
      if (!appearsIn(item)) continue
      const link = tag(item, 'link').trim().replace(/\/?$/, '/')
      const title = decode(tag(item, 'title')).trim().replace(/^(A RedMonk Conversation:\s*)+/i, 'A RedMonk Conversation: ')
      // RedMonk occasionally publishes the same video twice under two URLs.
      if (videos.some((video) => video.title === title)) continue
      const categories = [...item.matchAll(/<category><!\[CDATA\[(.*?)\]\]><\/category>/g)].map((m) => m[1])
      if (monkcastLinks.has(link) || /monkcast/i.test(title) || /monkcast/i.test(tag(item, 'description'))) continue
      if (isSomeoneElses(title)) continue
      videos.push({ title, url: link, date: new Date(tag(item, 'pubDate')).toISOString().slice(0, 10), series: seriesOf(title, categories) })
    }
    process.stdout.write(`page ${page}: ${videos.length} videos\r`)
  }

  // Guest appearances and talks outside RedMonk. RedMonk Conversations and
  // Quick Takes cross-posted to this category are already in `videos`.
  const appearances = []
  for (let page = 1; ; page++) {
    const xml = await get(`${APPEARANCES_FEED}?paged=${page}`)
    if (!xml) break
    for (const item of xml.match(/<item>[\s\S]*?<\/item>/g) ?? []) {
      const title = decode(tag(item, 'title')).trim()
      const intro = tag(item, 'content:encoded').slice(0, 1200)
      if (!/Holterhoff/i.test(title) && !/Holterhoff/i.test(intro)) continue
      if (/redmonk conversation|quick\s*(\(?ish\)?\s*)?take/i.test(title)) continue
      appearances.push({
        title,
        url: tag(item, 'link').trim(),
        date: new Date(tag(item, 'pubDate')).toISOString().slice(0, 10),
        kind: /keynote|kubecon|devopsdays|ignite|summit|conference/i.test(title) ? 'talk' : 'guest',
      })
    }
  }

  for (const entry of [...videos, ...appearances]) {
    const image = await ogImage(entry.url)
    if (image) entry.image = image
  }

  const byDate = (a, b) => b.date.localeCompare(a.date)
  videos.sort(byDate)
  appearances.sort(byDate)
  await writeFile(OUT, `${JSON.stringify({ updated: new Date().toISOString().slice(0, 10), appearances, videos }, null, 2)}\n`)
  console.log(`\nWrote ${videos.length} videos and ${appearances.length} appearances to ${OUT.pathname}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
