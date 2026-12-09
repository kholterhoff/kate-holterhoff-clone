import Image from 'next/image'
import Link from 'next/link'
import { displayDate, type MediaItem } from '@/components/MediaGrid'

export interface SpeakingStream {
  /** Kind of work, e.g. "The MonkCast". */
  label: string
  /** How many there are in all, e.g. "120 episodes". */
  count: string
  /** Section of /speaking with the full list. */
  href: string
  latest?: MediaItem
}

/** One column per kind of speaking work, each showing its newest item. */
export default function SpeakingSummary({ streams }: { streams: SpeakingStream[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {streams.map((stream) => (
        <li key={stream.label} className="flex flex-col border-t-2 border-accent pt-4">
          <p className="mb-1 text-xl">{stream.label}</p>
          <p className="meta mb-4">{stream.count}</p>
          {stream.latest ? <Latest item={stream.latest} /> : null}
          <Link href={stream.href} className="action-link mt-auto pt-4">
            See all →
          </Link>
        </li>
      ))}
    </ul>
  )
}

function Latest({ item }: { item: MediaItem }) {
  const body = (
    <>
      <div className="mb-3 aspect-[16/9] overflow-hidden border border-rule bg-accent-wash">
        {item.image ? (
          <Image
            src={item.image}
            alt=""
            width={640}
            height={360}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <p className="meta mb-1">
        Latest{item.eyebrow ? ` · ${item.eyebrow}` : ''}
        {item.eyebrow?.includes(item.date) ? '' : ` · ${displayDate(item.date)}`}
      </p>
      <p className={`leading-snug ${item.url ? 'group-hover:text-accent' : ''}`}>{item.title}</p>
    </>
  )
  return item.url ? (
    <a href={item.url} className="group block" target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div>{body}</div>
  )
}
