import ExternalLink from '@/components/ExternalLink'
import MediaThumb from '@/components/MediaThumb'
import { formatDate } from '@/lib/format'

export interface MediaItem {
  title: string
  /** Omit when there is no page or recording to link to. */
  url?: string
  /** ISO date (YYYY-MM-DD) or year (YYYY). */
  date: string
  image?: string
  /** Small line above the title, e.g. the show or event. */
  eyebrow?: string
}

/** "Stir Trek 2026 · May 1, 2026", skipping the date when the eyebrow already includes it. */
export function mediaMeta(item: MediaItem, prefix?: string): string {
  return [prefix, item.eyebrow, item.eyebrow?.includes(item.date) ? '' : formatDate(item.date)]
    .filter(Boolean)
    .join(' · ')
}

interface MediaCardProps {
  item: MediaItem
  /** The image's `sizes` attribute for this layout. */
  sizes: string
  /** Text before the eyebrow and date, e.g. "Latest". */
  metaPrefix?: string
  /** Heading level for the title; h4 when the card sits under an h3. */
  titleAs?: 'h3' | 'h4'
  titleClassName?: string
}

/** Thumbnail, date line, and title, linked (in a new tab) when the item has a URL. */
export function MediaCard({ item, sizes, metaPrefix, titleAs: Title = 'h3', titleClassName = '' }: MediaCardProps) {
  return (
    <ExternalLink href={item.url} className="group block">
      <MediaThumb src={item.image} sizes={sizes} width={640} height={360} className="mb-3 aspect-[16/9]" />
      <p className="meta mb-1">{mediaMeta(item, metaPrefix)}</p>
      <Title className={`text-lg leading-snug ${titleClassName} ${item.url ? 'group-hover:text-accent' : ''}`}>
        {item.title}
      </Title>
    </ExternalLink>
  )
}

const gridClass = 'grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'
const gridSizes = '(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw'

function Cards({ items }: { items: MediaItem[] }) {
  return (
    <ul className={gridClass}>
      {items.map((item) => (
        <li key={item.url ?? item.title}>
          <MediaCard item={item} sizes={gridSizes} />
        </li>
      ))}
    </ul>
  )
}

/** A grid of media cards. Items past `initial` sit behind a "Show all" toggle. */
export default function MediaGrid({ items, initial = 6 }: { items: MediaItem[]; initial?: number }) {
  const rest = items.slice(initial)

  return (
    <div>
      <Cards items={items.slice(0, initial)} />
      {rest.length > 0 ? (
        <details className="group/more mt-10">
          <summary className="action-link cursor-pointer list-none group-open/more:mb-10 [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">Show all {items.length} →</span>
            <span className="hidden group-open/more:inline">Show fewer ↑</span>
          </summary>
          <Cards items={rest} />
        </details>
      ) : null}
    </div>
  )
}
