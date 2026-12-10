import Link from 'next/link'
import { MediaCard, type MediaItem } from '@/components/MediaGrid'

export interface SpeakingStream {
  /** Kind of work, e.g. "The MonkCast". */
  label: string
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
          <h3 className="mb-4 text-xl font-normal leading-normal tracking-normal">{stream.label}</h3>
          {stream.latest ? (
            <MediaCard
              item={stream.latest}
              metaPrefix="Latest"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              titleAs="h4"
              titleClassName="font-normal tracking-normal"
            />
          ) : null}
          <Link href={stream.href} className="action-link mt-auto pt-4">
            See all <span className="sr-only">{stream.label}</span> →
          </Link>
        </li>
      ))}
    </ul>
  )
}
