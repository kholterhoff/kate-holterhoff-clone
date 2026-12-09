'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import Citation from '@/components/Citation'
import type { WritingCategory, WritingEntry } from '@/content/writing'

export interface ArchiveItem {
  entry: WritingEntry
  /** ISO date for live feed items; used only for sorting within a year. */
  sortDate?: string
}

interface WritingArchiveProps {
  items: ArchiveItem[]
  categories: { id: WritingCategory; label: string }[]
  initialCategory: WritingCategory | 'all'
}

export default function WritingArchive({ items, categories, initialCategory }: WritingArchiveProps) {
  const [category, setCategory] = useState<WritingCategory | 'all'>(initialCategory)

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

  const choose = (next: WritingCategory | 'all') => {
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
        {[{ id: 'all' as const, label: 'All' }, ...available].map((option) => (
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
    </div>
  )
}
