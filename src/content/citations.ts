import openalex from '@/content/citations.json'
import scholar from '@/content/citations-scholar.json'
import { writing } from '@/content/writing'
import { safeHref } from '@/lib/format'

/** A work by another scholar that cites Kate. */
export interface Citation {
  title: string
  authors: string[]
  /** Journal, book, publisher, or repository. */
  venue?: string
  /** 0 when the source gives no date. */
  year: number
  url?: string
  /** Titles of Kate's works it cites. */
  cites: string[]
}

/**
 * Citations to add by hand: arXiv papers that cite Kate's RedMonk posts
 * (found with https://search.arxiv.org/?query=Holterhoff), and anything new on
 * Google Scholar since the snapshot in citations-scholar.json was taken.
 */
const manualCitations: Citation[] = [
  {
    title: 'Chinese Whispers About Vulnerabilities',
    authors: ['Jukka Ruohonen'],
    venue: 'arXiv',
    year: 2026,
    url: 'https://arxiv.org/abs/2611.15462',
    cites: ['AI Slopageddon and the OSS Maintainers'],
  },
  {
    title: '3100 Opinions on Code Review in an AI World: Building Causal Theory from Practitioner Discourse',
    authors: ['Shyam Agarwal', 'Courtney Miller', 'Christian Kästner', 'Bogdan Vasilescu'],
    venue: 'arXiv',
    year: 2026,
    url: 'https://arxiv.org/abs/2607.07980',
    cites: ['The Generative AI Policy Landscape in Open Source'],
  },
  {
    title:
      '“AI Slop is DDoSing Open Source”: Understanding the Impact of AI-Generated Contributions on Open Source Sustainability',
    authors: ['Sadia Afroz', 'Courtney Miller', 'Tyler Menezes', 'Edward Gilmour', 'Anita Sarma', 'Zixuan Feng'],
    venue: 'arXiv',
    year: 2026,
    url: 'https://arxiv.org/abs/2607.04003',
    cites: ['AI Slopageddon and the OSS Maintainers'],
  },
]

/** Title with case, accents, spaces, and punctuation stripped, so near-identical titles match. Keeps any script. */
const key = (title: string) =>
  title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .slice(0, 40)

/** Same work if one title is the other plus a subtitle. */
const sameWork = (a: string, b: string) => {
  const [short, long] = a.length <= b.length ? [a, b] : [b, a]
  return short.length >= 15 && long.startsWith(short)
}

/**
 * Three sources, merged:
 * - citations-scholar.json: a snapshot of Google Scholar's "Cited by" lists
 *   (Scholar blocks automated access, so it's collected by hand).
 * - citations.json: OpenAlex, rebuilt by scripts/update-citations.mjs. Where
 *   it has the same work, its full author names and DOI links win.
 * - manualCitations above, including arXiv papers that cite her RedMonk posts.
 */
function merge(): Citation[] {
  const merged: Citation[] = [...manualCitations, ...scholar.citations].map((c) => ({ ...c, cites: [...c.cites] }))
  // Book-length works on Scholar whose chapters OpenAlex lists separately.
  const venues = new Set(merged.flatMap((c) => (c.venue ? [key(c.venue)] : [])))

  for (const found of openalex.citations) {
    const same = merged.find((c) => sameWork(key(c.title), key(found.title)))
    if (same) {
      same.authors = found.authors
      // Scholar's venue names the book or journal; OpenAlex's is often just the publisher.
      if (found.venue && !same.venue) same.venue = found.venue
      if (found.url?.startsWith('https://doi.org/')) same.url = found.url
      if (!same.year) same.year = found.year
      for (const title of found.cites) {
        if (!same.cites.some((t) => key(t) === key(title))) same.cites.push(title)
      }
    } else if (!venues.has(key(found.title))) {
      merged.push({ ...found, cites: [...found.cites] })
    }
  }
  // OpenAlex calls book publishers "Springer eBooks" and the like.
  return merged.map((c) => (c.venue ? { ...c, venue: c.venue.replace(/ eBooks$/, '') } : c))
}

export const citations: Citation[] = merge()
  // OpenAlex and Scholar links end up in href attributes, so keep only http(s) ones.
  .map((c) => ({ ...c, url: safeHref(c.url) }))
  .sort((a, b) => (b.year || -1) - (a.year || -1) || a.authors[0].localeCompare(b.authors[0]))

/** Kate's cited works that aren't in writing.ts, such as RedMonk posts from the live feed. */
const otherCitedWorks: Record<string, string> = {
  'AI Slopageddon and the OSS Maintainers':
    'https://redmonk.com/kholterhoff/2026/02/03/ai-slopageddon-and-the-oss-maintainers/',
  'The Generative AI Policy Landscape in Open Source':
    'https://redmonk.com/kholterhoff/2026/02/26/generative-ai-policy-landscape-in-open-source/',
}

/**
 * Kate's title as it appears in her bibliography (books in italics, the rest in
 * quotes), with a link to where it was published when there is one.
 */
export function citedWork(title: string): { label: string; url?: string } {
  const entry = writing.find((w) => key(w.title.replace(/\*/g, '')) === key(title))
  if (!entry) return { label: `“${title}”`, url: otherCitedWorks[title] }
  return { label: entry.category === 'books' ? `*${entry.title}*` : `“${entry.title}”`, url: entry.url }
}

/** Citing works that are books, so their titles go in italics rather than quotes. */
const citingBooks = new Set(
  [
    'American Scary',
    'Making Deep History',
    "The Victorian Mind's Eye",
    'Fieldwork of Empire',
    'Egyptian Gothic',
    'Design history and culture',
    'Humanizing the Digital',
  ].map(key),
)

/** Repositories, preprint servers, universities, and publishers, which Chicago sets in roman. */
const romanVenue =
  /arxiv|repository|archive \(|tspace|wakespace|nva \(|irdb|thesis|^macquarie university$|press$|publishers$|^(springer|elsevier|wiley)$/i

/** "ACM" → "A. C. M." so initials read the way Chicago sets them. */
function dotInitials(name: string): string {
  const parts = name.split(' ')
  if (parts.length < 2 || !/^\p{Lu}{1,4}$/u.test(parts[0])) return name
  return [[...parts[0]].map((c) => `${c}.`).join(' '), ...parts.slice(1)].join(' ')
}

/** First author inverted ("Kwok, A. C. M."); Chicago lists up to ten, else seven and "et al." */
function chicagoAuthors(authors: string[]): string {
  const names = authors.map(dotInitials)
  const first = names[0].includes(',')
    ? names[0]
    : (() => {
        const parts = names[0].split(' ')
        return parts.length < 2 ? names[0] : `${parts.at(-1)}, ${parts.slice(0, -1).join(' ')}`
      })()
  const list = [first, ...names.slice(1)]
  let text: string
  if (list.length > 10) text = `${list.slice(0, 7).join(', ')}, et al`
  else if (list.length === 1) text = list[0]
  else if (list.length === 2) text = `${list[0]}, and ${list[1]}`
  else text = `${list.slice(0, -1).join(', ')}, and ${list.at(-1)}`
  return text.endsWith('.') ? text : `${text}.`
}

/**
 * A citing work in Chicago bibliography style, split so the title can be linked:
 *   Kwok, A. C. M. “Victorians Viewing the Vikings.” *Nineteenth Century Studies*, 2026.
 *   Gamble, Clive. *Making Deep History*. 2021.
 */
export function chicagoCitation(c: Citation): { authors: string; title: string; rest: string } {
  const isBook = [...citingBooks].some((k) => key(c.title).startsWith(k))
  const ends = /[.?!]$/.test(c.title)
  const title = isBook
    ? `*${c.title}*${ends ? '' : '.'}`
    : `“${c.title.replace(/“/g, '‘').replace(/”/g, '’')}${ends ? '' : '.'}”`
  const venue = c.venue ? (isBook || romanVenue.test(c.venue) ? c.venue : `*${c.venue}*`) : ''
  const date = c.year ? String(c.year) : 'n.d.'
  return {
    authors: chicagoAuthors(c.authors),
    title,
    rest: `${venue ? `${venue}, ` : ''}${date}${date.endsWith('.') ? '' : '.'}`,
  }
}
