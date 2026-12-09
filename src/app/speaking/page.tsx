import type { Metadata } from 'next'
import Image from 'next/image'
import { appearances } from '@/content/podcasts'
import { formatDate, getMonkCastEpisodes } from '@/lib/feeds'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Public Speaking',
  description:
    'Podcasts and conversations hosted by Kate Holterhoff on The MonkCast and elsewhere, about developers, open source, and AI.',
  alternates: { canonical: '/speaking' },
}

function Thumbnail({ src }: { src?: string }) {
  return (
    <div className="aspect-[16/9] overflow-hidden border border-rule bg-accent-wash">
      {src ? (
        <Image
          src={src}
          alt=""
          width={640}
          height={360}
          sizes="(min-width: 768px) 280px, 100vw"
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="flex h-full items-center justify-center text-sm text-muted">The MonkCast</span>
      )}
    </div>
  )
}

export default async function SpeakingPage() {
  const episodes = await getMonkCastEpisodes(10, { withImages: true })

  return (
    <div className="space-y-16">
      <header className="max-w-prose">
        <p className="label mb-4">Public Speaking</p>
        <h1 className="page-title">Podcasts and conversations</h1>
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
              <li key={episode.link} className="grid gap-5 py-8 md:grid-cols-[17.5rem_1fr] md:gap-8">
                <Thumbnail src={episode.image} />
                <div>
                  <p className="meta mb-2">{formatDate(episode.date)}</p>
                  <h3 className="mb-2 text-xl leading-snug">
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
          <ul className="divide-y divide-rule border-y border-rule">
            {appearances.map((appearance) => (
              <li key={appearance.url} className="grid gap-5 py-8 md:grid-cols-[17.5rem_1fr] md:gap-8">
                <Thumbnail src={appearance.image} />
                <div>
                  <p className="label mb-2">
                    {appearance.show} · {appearance.role}
                    {appearance.year ? ` · ${appearance.year}` : ''}
                  </p>
                  <h3 className="text-xl leading-snug">
                    <a href={appearance.url} className="prose-link" target="_blank" rel="noopener noreferrer">
                      {appearance.title}
                    </a>
                  </h3>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
