import Image from 'next/image'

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

export function displayDate(date: string): string {
  if (/^\d{4}$/.test(date)) return date
  const time = Date.parse(date)
  if (Number.isNaN(time)) return ''
  return new Date(time).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

function MediaCard({ item }: { item: MediaItem }) {
  const body = (
    <>
      <div className="mb-3 aspect-[16/9] overflow-hidden border border-rule bg-accent-wash">
        {item.image ? (
          <Image
            src={item.image}
            alt=""
            width={640}
            height={360}
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <p className="meta mb-1">
        {[item.eyebrow, item.eyebrow?.includes(item.date) ? '' : displayDate(item.date)]
          .filter(Boolean)
          .join(' · ')}
      </p>
      <h3 className={`text-lg leading-snug ${item.url ? 'group-hover:text-accent' : ''}`}>{item.title}</h3>
    </>
  )

  return (
    <li>
      {item.url ? (
        <a href={item.url} className="group block" target="_blank" rel="noopener noreferrer">
          {body}
        </a>
      ) : (
        body
      )}
    </li>
  )
}

const gridClass = 'grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'

/** A grid of media cards. Items past `initial` sit behind a "Show all" toggle. */
export default function MediaGrid({ items, initial = 6 }: { items: MediaItem[]; initial?: number }) {
  const shown = items.slice(0, initial)
  const rest = items.slice(initial)

  return (
    <div>
      <ul className={gridClass}>
        {shown.map((item) => (
          <MediaCard key={item.url ?? item.title} item={item} />
        ))}
      </ul>
      {rest.length > 0 ? (
        <details className="group/more mt-10">
          <summary className="action-link cursor-pointer list-none group-open/more:mb-10 [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">Show all {items.length} →</span>
            <span className="hidden group-open/more:inline">Show fewer ↑</span>
          </summary>
          <ul className={gridClass}>
            {rest.map((item) => (
              <MediaCard key={item.url ?? item.title} item={item} />
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  )
}
