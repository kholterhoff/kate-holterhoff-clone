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
 * Citations to add by hand, e.g. ones that show up on Google Scholar after the
 * snapshot in citations-scholar.json was taken.
 */
const manualCitations: Citation[] = []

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
 * - manualCitations above.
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

/** Kate's title as it appears in her bibliography: books in italics, the rest in quotes. */
export function formatCitedTitle(title: string): string {
  const entry = writing.find((w) => key(w.title.replace(/\*/g, '')) === key(title))
  if (!entry) return `“${title}”`
  return entry.category === 'books' ? `*${entry.title}*` : `“${entry.title}”`
}
