import type { Metadata } from 'next'
import MediaGrid, { type MediaItem } from '@/components/MediaGrid'
import { appearances } from '@/content/podcasts'
import redmonk from '@/content/redmonk-videos.json'
import { getMonkCastEpisodes } from '@/lib/feeds'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Public Speaking',
  description:
    'Talks, podcast appearances, and video by Kate Holterhoff, including The MonkCast, The Docs Are In, and RedMonk Conversations.',
  alternates: { canonical: '/speaking' },
}

/** Show names for RedMonk-listed appearances, which only have a post title. */
function cleanTitle(title: string): string {
  return title.replace(/\s*\(Kate Holterhoff[^)]*\)\s*$/i, '')
}

/** "A RedMonk Conversation: X" reads as just "X" under the series heading. */
function withoutSeriesName(title: string): string {
  const short = title.replace(/^(A RedMonk Conversation|RedMonk Quick Take|The Docs Are In)\s*[:–—-]\s*/i, '')
  return short.charAt(0).toUpperCase() + short.slice(1)
}

const byDate = (a: MediaItem, b: MediaItem) => b.date.localeCompare(a.date)

type Appearance = MediaItem & { kind: string }

const allAppearances: Appearance[] = [
  ...appearances.map(({ title, url, date, image, show, kind }) => ({ title, url, date, image, kind, eyebrow: show })),
  ...redmonk.appearances.map(({ title, url, date, image, kind }) => ({ title: cleanTitle(title), url, date, image, kind })),
]
const appearancesOfKind = (kind: string): MediaItem[] =>
  allAppearances
    .filter((entry) => entry.kind === kind)
    .map(({ kind: _kind, ...item }) => item)
    .sort(byDate)

const talks = appearancesOfKind('talk')
const guestSpots = appearancesOfKind('guest')

const series: { id: string; title: string; description: string }[] = [
  {
    id: 'docs-are-in',
    title: 'The Docs Are In',
    description: 'Kate’s series on documentation, academia, and the people who move between them.',
  },
  {
    id: 'conversations',
    title: 'RedMonk Conversations',
    description: 'Long-form interviews with founders, maintainers, and engineers.',
  },
  {
    id: 'quick-takes',
    title: 'Quick Takes',
    description: 'Short analysis from the floor of developer conferences.',
  },
  {
    id: 'what-is',
    title: 'What Is / How To',
    description: 'Explainers on new developer technology.',
  },
  { id: 'other', title: 'More video', description: '' },
]

export default async function SpeakingPage() {
  const episodes = await getMonkCastEpisodes(9, { withImages: true })
  const monkcast: MediaItem[] = episodes.map((episode) => ({
    title: episode.title,
    url: episode.link,
    date: episode.date.slice(0, 10),
    image: episode.image,
  }))

  return (
    <div className="space-y-20">
      <header className="max-w-prose">
        <p className="label mb-4">Public Speaking</p>
        <h1 className="page-title">Talks, podcasts, and video</h1>
        <p className="text-muted">
          Kate speaks at developer conferences, joins other people&rsquo;s podcasts, and hosts{' '}
          <a href="https://monkcast.com/" className="prose-link" target="_blank" rel="noopener noreferrer">
            The MonkCast
          </a>{' '}
          and video series at{' '}
          <a href="https://redmonk.com/video/" className="prose-link" target="_blank" rel="noopener noreferrer">
            RedMonk
          </a>
          .
        </p>
      </header>

      {talks.length > 0 ? (
        <section aria-labelledby="talks-heading">
          <h2 id="talks-heading" className="section-title mb-8">
            Talks
          </h2>
          <MediaGrid items={talks} />
        </section>
      ) : null}

      {guestSpots.length > 0 ? (
        <section aria-labelledby="guest-heading">
          <h2 id="guest-heading" className="section-title mb-8">
            Guest appearances
          </h2>
          <MediaGrid items={guestSpots} />
        </section>
      ) : null}

      <section aria-labelledby="monkcast-heading">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="monkcast-heading" className="section-title mb-0">
            The MonkCast
          </h2>
          <a href="https://monkcast.com/" className="action-link" target="_blank" rel="noopener noreferrer">
            All episodes →
          </a>
        </div>
        {monkcast.length > 0 ? (
          <MediaGrid items={monkcast} initial={9} />
        ) : (
          <p className="text-muted">
            Episodes are available at{' '}
            <a href="https://monkcast.com/" className="prose-link">
              monkcast.com
            </a>
            .
          </p>
        )}
      </section>

      <section aria-labelledby="redmonk-video-heading" className="space-y-14">
        <div className="max-w-prose">
          <h2 id="redmonk-video-heading" className="section-title">
            Video at RedMonk
          </h2>
          <p className="text-muted">
            More at{' '}
            <a href="https://redmonk.com/video/" className="prose-link" target="_blank" rel="noopener noreferrer">
              redmonk.com/video
            </a>
            .
          </p>
        </div>
        {series.map(({ id, title, description }) => {
          const items: MediaItem[] = redmonk.videos
            .filter((video) => video.series === id)
            .map((video) => ({ ...video, title: withoutSeriesName(video.title) }))
          if (items.length === 0) return null
          return (
            <section key={id} aria-labelledby={`${id}-heading`}>
              <h3 id={`${id}-heading`} className="mb-1 text-2xl">
                {title}
              </h3>
              {description ? <p className="mb-6 text-base text-muted">{description}</p> : <div className="mb-6" />}
              <MediaGrid items={items} />
            </section>
          )
        })}
      </section>
    </div>
  )
}
