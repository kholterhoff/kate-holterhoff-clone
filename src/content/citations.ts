import openalex from '@/content/citations.json'
import scholar from '@/content/citations-scholar.json'
import { writing } from '@/content/writing'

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

export const citations: Citation[] = merge().sort(
  (a, b) => (b.year || -1) - (a.year || -1) || a.authors[0].localeCompare(b.authors[0]),
)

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
