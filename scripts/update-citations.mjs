#!/usr/bin/env node
/**
 * Rebuilds src/content/citations.json: works by other scholars that cite Kate,
 * from OpenAlex (https://openalex.org), a free and open index of scholarship.
 *
 *   node scripts/update-citations.mjs
 *
 * Google Scholar finds more but blocks automated access, so add anything it
 * lists that's missing here to `manualCitations` in src/content/citations.ts.
 *
 * Skipped: Kate's own work, bibliography listings, and duplicates (the same
 * paper posted in several places, or the chapters of a book already listed).
 */
import { readFile, writeFile } from 'node:fs/promises'

const AUTHOR = 'A5037629707' // Kate Holterhoff on OpenAlex
const API = 'https://api.openalex.org'
const OUT = new URL('../src/content/citations.json', import.meta.url)

async function get(path) {
  const response = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`${response.status} for ${path}`)
  return response.json()
}

const key = (title) => (title ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 40)

async function main() {
  const { results: works } = await get(
    `/works?filter=author.id:${AUTHOR}&per-page=200&select=id,title,publication_year,cited_by_count`,
  )

  const found = []
  for (const work of works.filter((w) => w.cited_by_count > 0)) {
    const id = work.id.split('/').pop()
    const { results } = await get(
      `/works?filter=cites:${id}&per-page=200&select=id,title,publication_year,doi,authorships,primary_location,type`,
    )
    for (const citing of results) {
      found.push({
        title: citing.title,
        authors: citing.authorships.map((a) => a.author.display_name),
        venue: citing.primary_location?.source?.display_name ?? undefined,
        year: citing.publication_year,
        type: citing.type,
        url: citing.doi ?? citing.id,
        cites: work.title,
      })
    }
  }

  const citations = []
  for (const item of found.sort((a, b) => a.year - b.year)) {
    if (!item.title || item.authors.length === 0) continue
    if (item.authors.some((name) => /Holterhoff/i.test(name))) continue
    if (/current bibliography|edição completa/i.test(item.title)) continue
    const same = citations.find((c) => key(c.title) === key(item.title))
    if (same) {
      if (!same.cites.includes(item.cites)) same.cites.push(item.cites)
      continue
    }
    citations.push({ ...item, cites: [item.cites] })
  }

  // A book and its own chapters both show up; keep the book.
  const books = citations.filter((c) => c.type === 'book')
  const kept = citations.filter(
    (c) =>
      c.type !== 'book-chapter' ||
      !books.some((b) => b.year === c.year && b.authors[0] === c.authors[0] && b.cites.some((t) => c.cites.includes(t))),
  )

  const output = kept
    .map(({ type: _type, ...c }) => c)
    .sort((a, b) => b.year - a.year || a.authors[0].localeCompare(b.authors[0]))

  // Only rewrite the file when the citations changed, so the weekly job doesn't
  // open a pull request just to bump the date.
  const previous = await readFile(OUT, 'utf8')
    .then((text) => JSON.parse(text).citations)
    .catch(() => null)
  if (JSON.stringify(previous) === JSON.stringify(output)) {
    console.log(`No change: still ${output.length} citations.`)
    return
  }
  await writeFile(OUT, `${JSON.stringify({ updated: new Date().toISOString().slice(0, 10), citations: output }, null, 2)}\n`)
  console.log(`Wrote ${output.length} citations (from ${found.length} OpenAlex records) to ${OUT.pathname}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
