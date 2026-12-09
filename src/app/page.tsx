import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import NewsletterSignup from '@/components/NewsletterSignup'
import RichText from '@/components/RichText'
import { books } from '@/content/books'
import { formatDate, getMonkCastEpisodes, getRedMonkPosts } from '@/lib/feeds'

export const revalidate = 3600

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default async function Home() {
  const [posts, episodes] = await Promise.all([getRedMonkPosts(3), getMonkCastEpisodes(1)])
  const latestEpisode = episodes[0]
  const latestBook = books[0]
  const bookPraise = latestBook?.praise[0]

  return (
    <div className="space-y-24">
      <section className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div>
          <p className="label mb-5">Writer · Scholar · Analyst</p>
          <h1 className="mb-6 text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05]">
            Fiction and nonfiction about biology, technology, and the imagination.
          </h1>
          <p className="max-w-prose text-muted">
            Kate Holterhoff is at work on a novel of speculative fiction where the life sciences
            meet the machines we build. She is the author of two books on Victorian fiction and
            science, and an industry analyst at{' '}
            <a href="https://redmonk.com/team/kate-holterhoff/" className="prose-link">
              RedMonk
            </a>
            , where she writes and podcasts about how developers adopt new technology.
          </p>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/fiction" className="button">
              About the fiction
            </Link>
            <Link href="/about" className="action-link self-center">
              Full bio →
            </Link>
          </p>
        </div>

        <div className="mx-auto w-full max-w-xs md:max-w-none">
          <Image
            src="/kate-profile-new.png"
            alt="Portrait of Kate Holterhoff"
            width={640}
            height={642}
            priority
            sizes="(min-width: 768px) 360px, 320px"
            className="aspect-square w-full border border-rule object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="now-heading">
        <h2 id="now-heading" className="label mb-6">
          Recent work
        </h2>
        <div className="grid gap-px border border-rule bg-rule md:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col bg-paper p-6 md:p-8">
            <p className="label mb-3">Fiction</p>
            <h3 className="mb-3 text-2xl">A novel in progress</h3>
            <p className="mb-6 text-muted">
              Upmarket speculative fiction where biology and technology collide.
            </p>
            <Link href="/fiction" className="action-link mt-auto">
              Read more →
            </Link>
          </div>

          {latestBook ? (
            <div className="grid gap-6 bg-paper p-6 sm:grid-cols-[9rem_1fr] md:p-8">
              <Link href="/writing#books" className="block self-start">
                <Image
                  src={latestBook.cover.src}
                  alt={`Cover of ${latestBook.title}`}
                  width={latestBook.cover.width}
                  height={latestBook.cover.height}
                  sizes="144px"
                  className="w-36 border border-rule shadow-sm"
                />
              </Link>
              <div className="flex flex-col">
                <p className="label mb-3">
                  Latest book · {latestBook.publisher}, {latestBook.year}
                </p>
                <h3 className="mb-3 text-xl italic leading-snug">{latestBook.title}</h3>
                {latestBook.honors?.map((honor) => (
                  <p key={honor} className="mb-4 text-sm font-medium text-accent">
                    {honor}
                  </p>
                ))}
                {bookPraise ? (
                  <figure className="mb-5 border-l-2 border-accent pl-4">
                    <blockquote className="text-base leading-relaxed">
                      “<RichText text={bookPraise.quote} />”
                    </blockquote>
                    <figcaption className="mt-1 text-sm text-muted">
                      — <RichText text={bookPraise.source} />
                    </figcaption>
                  </figure>
                ) : null}
                <Link href="/writing#books" className="action-link mt-auto">
                  Books and reviews →
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {posts.length > 0 ? (
        <section aria-labelledby="redmonk-heading">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="redmonk-heading" className="label">
              Lately at RedMonk
            </h2>
            <Link href="/writing?category=technology" className="action-link">
              All tech writing →
            </Link>
          </div>
          <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
            {posts.map((post) => (
              <li key={post.link}>
                <a href={post.link} className="group block" target="_blank" rel="noopener noreferrer">
                  <div className="mb-4 aspect-[16/10] overflow-hidden border border-rule bg-accent-wash">
                    {post.image ? (
                      <Image
                        src={post.image}
                        alt=""
                        width={640}
                        height={400}
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </div>
                  <p className="meta mb-2">{formatDate(post.date)}</p>
                  <h3 className="mb-2 text-xl leading-snug group-hover:text-accent">{post.title}</h3>
                  <p className="line-clamp-3 text-base text-muted">{post.summary}</p>
                </a>
              </li>
            ))}
          </ul>
          {latestEpisode ? (
            <p className="mt-10 text-base text-muted">
              <span className="label mr-2">Latest episode</span>
              <a href={latestEpisode.link} className="prose-link" target="_blank" rel="noopener noreferrer">
                {latestEpisode.title}
              </a>{' '}
              on The MonkCast.{' '}
              <Link href="/speaking" className="prose-link">
                More episodes
              </Link>
            </p>
          ) : null}
        </section>
      ) : null}

      <NewsletterSignup />
    </div>
  )
}
