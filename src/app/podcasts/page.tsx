import type { Metadata } from 'next'
import { appearances } from '@/content/podcasts'
import { formatDate, getMonkCastEpisodes } from '@/lib/feeds'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Podcasts',
  description:
    'Conversations hosted by Kate Holterhoff on The MonkCast and elsewhere, about developers, open source, and AI.',
  alternates: { canonical: '/podcasts' },
}

export default async function PodcastsPage() {
  const episodes = await getMonkCastEpisodes(10)

  return (
    <div className="space-y-16">
      <header className="max-w-prose">
        <p className="label mb-4">Podcasts</p>
        <h1 className="page-title">Conversations</h1>
        <p className="text-muted">
          Kate regularly hosts{' '}
          <a href="https://monkcast.com/" className="prose-link" target="_blank" rel="noopener noreferrer">
            The MonkCast
          </a>
          , RedMonk&rsquo;s podcast, talking with the people building developer tools, open
          source projects, and AI systems.
        </p>
      </header>

      <section aria-labelledby="monkcast-heading">
        <h2 id="monkcast-heading" className="section-title">
          Recent episodes of The MonkCast
        </h2>
        {episodes.length > 0 ? (
          <ul className="divide-y divide-rule border-y border-rule">
            {episodes.map((episode) => (
              <li key={episode.link} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-8">
                <p className="label pt-1">{formatDate(episode.date)}</p>
                <div>
                  <h3 className="mb-2 text-xl">
                    <a href={episode.link} className="prose-link" target="_blank" rel="noopener noreferrer">
                      {episode.title}
                    </a>
                  </h3>
                  <p className="line-clamp-3 text-base text-muted">{episode.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">
            Episodes are available at{' '}
            <a href="https://monkcast.com/" className="prose-link">
              monkcast.com
            </a>
            .
          </p>
        )}
        <p className="mt-6">
          <a href="https://monkcast.com/" className="action-link" target="_blank" rel="noopener noreferrer">
            All episodes →
          </a>
        </p>
      </section>

      {appearances.length > 0 ? (
        <section aria-labelledby="elsewhere-heading">
          <h2 id="elsewhere-heading" className="section-title">
            Elsewhere
          </h2>
          <ul className="space-y-4">
            {appearances.map((appearance) => (
              <li key={appearance.url}>
                <p className="label mb-1">
                  {appearance.show} · {appearance.role}
                  {appearance.year ? ` · ${appearance.year}` : ''}
                </p>
                <a href={appearance.url} className="prose-link text-lg" target="_blank" rel="noopener noreferrer">
                  {appearance.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
