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

const redmonkVideos: MediaItem[] = redmonk.videos
  .map(({ title, url, date, image }) => ({ title, url, date, image }))
  .sort(byDate)

const talks = appearancesOfKind('talk')
const guestSpots = appearancesOfKind('guest')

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
          Kate speaks at developer conferences, guests on podcasts, and hosts{' '}
          <a href="https://monkcast.com/" className="prose-link" target="_blank" rel="noopener noreferrer">
            The MonkCast
          </a>{' '}
          among other{' '}
          <a href="https://redmonk.com/video/" className="prose-link" target="_blank" rel="noopener noreferrer">
            video series
          </a>{' '}
          at RedMonk.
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

      <section aria-labelledby="redmonk-video-heading">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="redmonk-video-heading" className="section-title mb-0">
            RedMonk Videos
          </h2>
          <a href="https://redmonk.com/video/" className="action-link" target="_blank" rel="noopener noreferrer">
            All RedMonk videos →
          </a>
        </div>
        <MediaGrid items={redmonkVideos} initial={9} />
      </section>
    </div>
  )
}
