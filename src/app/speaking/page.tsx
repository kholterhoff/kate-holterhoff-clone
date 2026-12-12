import type { Metadata } from 'next'
import ExternalLink from '@/components/ExternalLink'
import JsonLd from '@/components/JsonLd'
import MediaGrid from '@/components/MediaGrid'
import { episodeToMediaItem, getMonkCastEpisodes } from '@/lib/feeds'
import { guestSpots, redmonkVideos, talks } from '@/lib/speaking'
import { talksLd } from '@/lib/structured-data'
import { pageMetadata } from '@/lib/site'

export const revalidate = 3600

export const metadata: Metadata = pageMetadata({
  title: 'Public Speaking',
  description:
    'Talks, podcast appearances, and video by Kate Holterhoff, including The MonkCast, The Docs Are In, and RedMonk Conversations.',
  path: '/speaking',
})

export default async function SpeakingPage() {
  const monkcast = (await getMonkCastEpisodes(9, { withImages: true })).map(episodeToMediaItem)

  return (
    <div className="space-y-20">
      <header className="max-w-prose">
        <p className="label mb-4">Public Speaking</p>
        <h1 className="page-title">Talks, podcasts, and video</h1>
        <p className="text-muted">
          Kate speaks at developer conferences, guests on podcasts, and hosts{' '}
          <ExternalLink href="https://monkcast.com/" className="prose-link">
            The MonkCast
          </ExternalLink>{' '}
          among other{' '}
          <ExternalLink href="https://redmonk.com/video/" className="prose-link">
            video series
          </ExternalLink>{' '}
          at RedMonk.
        </p>
      </header>

      {talks.length > 0 ? <JsonLd data={talksLd(talks)} /> : null}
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
          <ExternalLink href="https://monkcast.com/" className="action-link">
            All episodes →
          </ExternalLink>
        </div>
        {monkcast.length > 0 ? (
          <MediaGrid items={monkcast} initial={9} />
        ) : (
          <p className="text-muted">
            Episodes are available at{' '}
            <ExternalLink href="https://monkcast.com/" className="prose-link">
              monkcast.com
            </ExternalLink>
            .
          </p>
        )}
      </section>

      <section aria-labelledby="redmonk-video-heading">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="redmonk-video-heading" className="section-title mb-0">
            RedMonk Videos
          </h2>
          <ExternalLink href="https://redmonk.com/video/" className="action-link">
            All RedMonk videos →
          </ExternalLink>
        </div>
        <MediaGrid items={redmonkVideos} initial={9} />
      </section>
    </div>
  )
}
