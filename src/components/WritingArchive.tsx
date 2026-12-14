'use client'

import Image from 'next/image'
import { type ReactNode, useEffect, useMemo, useState } from 'react'
import type { Logo } from '@/content/logos'
import type { WritingCategory } from '@/content/writing'

/** A category of Kate's writing, all of it, or the works that cite her. */
export type ArchiveTab = WritingCategory | 'all' | 'projects' | 'cited-by'

/**
 * One row of the archive. The citation itself is rendered on the server and
 * passed in, so the formatting code and content files stay out of the browser bundle.
 */
export interface ArchiveItem {
  key: string
  year: number
  category: WritingCategory
  /** Other tabs the item also appears under, e.g. books under Academic Publications. */
  alsoIn?: ArchiveTab[]
  /** ISO date for live feed items; used only for sorting within a year. */
  sortDate?: string
  /** Header image for a live feed post, shown wide. */
  image?: string
  /** Book cover, shown tall. */
  cover?: { src: string; width: number; height: number }
  /** Outlet logo, shown in a square tile when there's no cover. */
  logo?: Logo
  citation: ReactNode
}

interface WritingArchiveProps {
  items: ArchiveItem[]
  categories: { id: WritingCategory; label: string }[]
  /** Server-rendered list of digital projects, shown under its own tab. */
  projects?: ReactNode
  /** Server-rendered list shown under a separate "Cited by" tab. */
  citedBy?: ReactNode
}

const isTab = (value: string | null, tabs: { id: string }[]): value is ArchiveTab =>
  value !== null && tabs.some((tab) => tab.id === value)

export default function WritingArchive({ items, categories, projects, citedBy }: WritingArchiveProps) {
  const [category, setCategory] = useState<ArchiveTab>('all')

  const tabs = useMemo(
    () => [
      { id: 'all' as const, label: 'All' },
      ...categories.filter((option) => items.some((item) => item.category === option.id)),
      ...(projects ? [{ id: 'projects' as const, label: 'Digital Projects' }] : []),
      ...(citedBy ? [{ id: 'cited-by' as const, label: 'Cited by' }] : []),
    ],
    [categories, items, projects, citedBy]
  )

  // The page is static, so a ?category= link is applied once it loads.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('category')
    if (isTab(requested, tabs)) setCategory(requested)
  }, [tabs])

  const byYear = useMemo(() => {
    const groups = new Map<number, ArchiveItem[]>()
    for (const item of items) {
      if (category !== 'all' && item.category !== category && !item.alsoIn?.includes(category)) continue
      const list = groups.get(item.year) ?? []
      list.push(item)
      groups.set(item.year, list)
    }
    return [...groups.entries()]
      .sort(([a], [b]) => b - a)
      .map(([year, list]) => [year, list.sort((a, b) => (b.sortDate ?? '').localeCompare(a.sortDate ?? ''))] as const)
  }, [items, category])

  const choose = (next: ArchiveTab) => {
    setCategory(next)
    const url = new URL(window.location.href)
    if (next === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', next)
    window.history.replaceState(null, '', url)
  }

  const label = (id: WritingCategory) => categories.find((option) => option.id === id)?.label ?? id
  const count = byYear.reduce((total, [, list]) => total + list.length, 0)
  const current = tabs.find((tab) => tab.id === category)?.label ?? 'All'

  return (
    <div>
      <fieldset className="mb-10 flex flex-wrap gap-2" data-print-hidden>
        <legend className="sr-only">Filter by category</legend>
        {tabs.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={category === option.id}
            onClick={() => choose(option.id)}
            className="chip"
          >
            {option.label}
          </button>
        ))}
      </fieldset>

      <p className="sr-only" aria-live="polite">
        {category === 'cited-by'
          ? 'Showing works that cite Kate.'
          : category === 'projects'
            ? 'Showing digital projects.'
            : `Showing ${count} items: ${current}.`}
      </p>

      {/* Always in the HTML, so crawlers and agents see who cites Kate; the tab only shows or hides it. */}
      {citedBy ? <div hidden={category !== 'cited-by'}>{citedBy}</div> : null}
      {projects ? <div hidden={category !== 'projects'}>{projects}</div> : null}
      {category === 'cited-by' || category === 'projects' ? null : (
        <div className="divide-y divide-rule border-t border-rule">
          {byYear.map(([year, list]) => (
            <section key={year} aria-labelledby={`year-${year}`} className="grid gap-4 py-8 md:grid-cols-[6rem_1fr]">
              <h3 id={`year-${year}`} className="meta">
                {year}
              </h3>
              <ul className="space-y-6">
                {list.map((item) => (
                  <li
                    key={item.key}
                    className={item.image || item.cover || item.logo ? 'flex items-start gap-5' : undefined}
                  >
                    {item.cover ? (
                      <div className="order-last shrink-0">
                        <Image
                          src={item.cover.src}
                          alt=""
                          width={item.cover.width}
                          height={item.cover.height}
                          sizes="96px"
                          className="h-auto w-16 border border-rule shadow-sm sm:w-24"
                        />
                      </div>
                    ) : item.logo ? (
                      <div
                        className="order-last flex aspect-square w-16 shrink-0 items-center justify-center border border-rule bg-white p-2 shadow-sm sm:w-24"
                        style={item.logo.background ? { background: item.logo.background } : undefined}
                      >
                        <Image
                          src={item.logo.src}
                          alt=""
                          width={96}
                          height={96}
                          sizes="96px"
                          // SVG logos are already small and sharp at any size.
                          unoptimized={item.logo.src.endsWith('.svg')}
                          className="max-h-full w-full object-contain"
                        />
                      </div>
                    ) : item.image ? (
                      <div className="order-last hidden shrink-0 sm:block">
                        <Image
                          src={item.image}
                          alt=""
                          width={176}
                          height={110}
                          sizes="176px"
                          className="h-[110px] w-44 border border-rule object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="min-w-0 flex-1">
                      {/* On a filtered tab every row has the same category, so the label only shows under All. */}
                      {category === 'all' ? <p className="label mb-1">{label(item.category)}</p> : null}
                      <p className="text-[1.0625rem] leading-relaxed">{item.citation}</p>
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
