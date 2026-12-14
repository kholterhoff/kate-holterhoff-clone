import type { Metadata } from 'next'
import Link from 'next/link'
import BackToTop from '@/components/BackToTop'
import BookShowcase from '@/components/BookShowcase'
import CitedBy from '@/components/CitedBy'
import Citation from '@/components/Citation'
import ExternalLink from '@/components/ExternalLink'
import JsonLd from '@/components/JsonLd'
import ProjectList from '@/components/ProjectList'
import WritingArchive, { type ArchiveItem } from '@/components/WritingArchive'
import { citations } from '@/content/citations'
import { books } from '@/content/books'
import { logos } from '@/content/logos'
import { projects } from '@/content/projects'
import { type WritingEntry, writing, writingCategories } from '@/content/writing'
import { getRedMonkPosts } from '@/lib/feeds'
import { formatDate } from '@/lib/format'
import { publicationsLd } from '@/lib/structured-data'
import { pageMetadata } from '@/lib/site'

export const revalidate = 3600

export const metadata: Metadata = pageMetadata({
  title: 'Publications',
  description:
    'Books, tech writing, and academic publications by Kate Holterhoff, from Victorian fiction and Darwin to frontend engineering and AI.',
  path: '/publications',
})

export default async function PublicationsPage() {
  const posts = await getRedMonkPosts(10)

  const toItem = (entry: WritingEntry, sortDate?: string): ArchiveItem => ({
    key: `${entry.title}-${entry.year}`,
    year: entry.year,
    category: entry.category,
    // Kate's books are academic monographs, so they're listed with her scholarship too.
    alsoIn: entry.category === 'books' ? ['scholarship'] : undefined,
    sortDate,
    image: entry.image,
    cover:
      entry.category === 'books'
        ? books.find((book) => book.title === entry.title)?.cover
        : entry.cover
          ? { src: entry.cover, width: 200, height: 300 }
          : undefined,
    logo: entry.logo ? logos[entry.logo] : undefined,
    citation: <Citation entry={entry} showAuthor />,
  })

  const items: ArchiveItem[] = [
    ...posts.map((post) =>
      toItem(
        {
          title: post.title,
          url: post.link,
          venue: '*console.log()* (blog), RedMonk',
          details: `${formatDate(post.date)}.`,
          year: new Date(post.date).getUTCFullYear(),
          category: 'technology',
          image: post.image,
        },
        post.date
      )
    ),
    ...writing.map((entry) => toItem(entry)),
  ]

  return (
    <div>
      <JsonLd data={publicationsLd(books, writing)} />
      <header className="mb-14 max-w-prose">
        <h1 className="page-title">Publications</h1>
        <nav aria-label="Elsewhere" className="mt-6 flex flex-wrap gap-2">
          <Link href="/cv" className="chip">
            CV
          </Link>
          <ExternalLink href="https://redmonk.com/kholterhoff/" className="chip">
            RedMonk Blog
          </ExternalLink>
          <a href="#all-writing" className="chip">
            All writing
          </a>
        </nav>
      </header>

      <section id="books" aria-labelledby="books-heading" className="mb-20 scroll-mt-8">
        <h2 id="books-heading" className="section-title mb-10">
          Books
        </h2>
        <div className="space-y-16">
          {books.map((book, index) => (
            <BookShowcase key={book.title} book={book} priority={index === 0} />
          ))}
        </div>
      </section>

      <section id="all-writing" aria-labelledby="all-writing-heading" className="scroll-mt-8">
        <h2 id="all-writing-heading" className="section-title mb-6">
          All writing
        </h2>
        <WritingArchive
          items={items}
          categories={writingCategories}
          projects={<ProjectList projects={projects} />}
          citedBy={citations.length > 0 ? <CitedBy citations={citations} /> : undefined}
        />
      </section>

      <BackToTop />
    </div>
  )
}
