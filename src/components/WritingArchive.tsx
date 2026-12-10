'use client'

import Image from 'next/image'
import { Fragment, useMemo, useState } from 'react'
import Citation from '@/components/Citation'
import RichText from '@/components/RichText'
import { type Citation as CitingWork, citedWork } from '@/content/citations'
import type { WritingCategory, WritingEntry } from '@/content/writing'

/** A category of Kate's writing, all of it, or the works that cite her. */
export type ArchiveTab = WritingCategory | 'all' | 'cited-by'

export interface ArchiveItem {
  entry: WritingEntry
  /** ISO date for live feed items; used only for sorting within a year. */
  sortDate?: string
}

interface WritingArchiveProps {
  items: ArchiveItem[]
  categories: { id: WritingCategory; label: string }[]
  initialCategory: ArchiveTab
  /** Shown under a separate "Cited by" tab. */
  citations?: CitingWork[]
}

export default function WritingArchive({ items, categories, initialCategory, citations = [] }: WritingArchiveProps) {
  const [category, setCategory] = useState<ArchiveTab>(initialCategory)

  const available = categories.filter((option) => items.some((item) => item.entry.category === option.id))

  const byYear = useMemo(() => {
    const visible = items.filter((item) => category === 'all' || item.entry.category === category)
    const groups = new Map<number, ArchiveItem[]>()
    for (const item of visible) {
      const list = groups.get(item.entry.year) ?? []
      list.push(item)
      groups.set(item.entry.year, list)
    }
    return [...groups.entries()]
      .sort(([a], [b]) => b - a)
      .map(([year, list]) => [
        year,
        list.sort((a, b) => (b.sortDate ?? '').localeCompare(a.sortDate ?? '')),
      ] as const)
  }, [items, category])

  const choose = (next: ArchiveTab) => {
    setCategory(next)
    const url = new URL(window.location.href)
    if (next === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', next)
    window.history.replaceState(null, '', url)
  }

  const label = (id: WritingCategory) => categories.find((option) => option.id === id)?.label ?? id

  return (
    <div>
      <fieldset className="mb-10 flex flex-wrap gap-2" data-print-hidden>
        <legend className="sr-only">Filter by category</legend>
        {[
          { id: 'all' as const, label: 'All' },
          ...available,
          ...(citations.length ? [{ id: 'cited-by' as const, label: 'Cited by' }] : []),
        ].map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={category === option.id}
            onClick={() => choose(option.id)}
            className={`border px-3.5 py-1.5 text-base transition-colors ${
              category === option.id
                ? 'border-accent bg-accent text-paper'
                : 'border-rule text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {option.label}
          </button>
        ))}
      </fieldset>

      {category === 'cited-by' ? (
        <CitedBy citations={citations} />
      ) : (
        <div className="divide-y divide-rule border-t border-rule">
          {byYear.map(([year, list]) => (
            <section key={year} className="grid gap-4 py-8 md:grid-cols-[6rem_1fr]">
              <h2 className="meta">{year}</h2>
              <ul className="space-y-6">
                {list.map((item) => (
                  <li
                    key={`${item.entry.title}-${item.entry.year}`}
                    className={item.entry.image ? 'flex items-start gap-5' : undefined}
                  >
                    {item.entry.image ? (
                      <div className="order-last hidden shrink-0 sm:block">
                        <Image
                          src={item.entry.image}
                          alt=""
                          width={176}
                          height={110}
                          sizes="176px"
                          className="h-[110px] w-44 border border-rule object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <p className="label mb-1">{label(item.entry.category)}</p>
                      <p className="text-[1.0625rem] leading-relaxed">
                        <Citation entry={item.entry} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

/** Up to three names, then "et al." Ends with a period either way. */
function authorList(authors: string[]): string {
  if (authors.length > 3) return `${authors.slice(0, 3).join(', ')}, et al.`
  const names = authors.join(', ')
  return names.endsWith('.') ? names : `${names}.`
}

/** A period after the title, unless it already ends in punctuation. */
const stop = (text: string) => (/[.?!]$/.test(text) ? '' : '.')

function CitedBy({ citations }: { citations: CitingWork[] }) {
  const years = [...new Set(citations.map((c) => c.year))].sort((a, b) => b - a)
  return (
    <div>
      <p className="mb-8 max-w-prose text-muted">
        Work by other scholars that cites Kate&rsquo;s research, {citations.length} in all, gathered from Google
        Scholar, OpenAlex, and arXiv.
      </p>
      <div className="divide-y divide-rule border-t border-rule">
        {years.map((year) => (
          <section key={year} className="grid gap-4 py-8 md:grid-cols-[6rem_1fr]">
            <h2 className="meta">{year || 'Undated'}</h2>
            <ul className="space-y-6">
              {citations
                .filter((c) => c.year === year)
                .map((c) => (
                  <li key={`${c.title}-${c.authors[0]}`}>
                    <p className="text-[1.0625rem] leading-relaxed">
                      {authorList(c.authors)}{' '}
                      {c.url ? (
                        <a href={c.url} className="prose-link" target="_blank" rel="noopener noreferrer">
                          {c.title}
                        </a>
                      ) : (
                        c.title
                      )}
                      {c.venue ? (
                        <>
                          {stop(c.title)} <span className="text-muted">{c.venue}.</span>
                        </>
                      ) : (
                        stop(c.title)
                      )}
                    </p>
                    <p className="meta mt-1">
                      Cites{' '}
                      {c.cites.map(citedWork).map((work, i) => (
                        <Fragment key={work.label}>
                          {i > 0 ? ' and ' : null}
                          {work.url ? (
                            <a href={work.url} className="prose-link" target="_blank" rel="noopener noreferrer">
                              <RichText text={work.label} />
                            </a>
                          ) : (
                            <RichText text={work.label} />
                          )}
                        </Fragment>
                      ))}
                    </p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
