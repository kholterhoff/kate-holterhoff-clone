import type { Metadata } from 'next'
import Link from 'next/link'
import BookShowcase from '@/components/BookShowcase'
import WritingArchive, { type ArchiveItem, type ArchiveTab } from '@/components/WritingArchive'
import { citations } from '@/content/citations'
import { books } from '@/content/books'
import { type WritingCategory, writing, writingCategories } from '@/content/writing'
import { formatDate, getRedMonkPosts } from '@/lib/feeds'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Publications',
  description:
    'Books, tech writing, and academic publications by Kate Holterhoff, from Victorian fiction and Darwin to frontend engineering and AI.',
  alternates: { canonical: '/writing' },
}

/** Styled like the category tabs in the writing archive below. */
const quickLink =
  'border border-rule px-3.5 py-1.5 text-base text-muted transition-colors hover:border-accent hover:text-accent'

interface WritingPageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function WritingPage({ searchParams }: WritingPageProps) {
  const [{ category }, posts] = await Promise.all([searchParams, getRedMonkPosts(10)])

  const redmonkItems: ArchiveItem[] = posts.map((post) => ({
    sortDate: post.date,
    entry: {
      title: post.title,
      url: post.link,
      venue: '*console.log()* (blog), RedMonk',
      details: `${formatDate(post.date)}.`,
      year: new Date(post.date).getUTCFullYear(),
      category: 'technology',
      image: post.image,
    },
  }))

  const items: ArchiveItem[] = [...redmonkItems, ...writing.map((entry) => ({ entry }))]

  const initialCategory: ArchiveTab =
    category === 'cited-by'
      ? 'cited-by'
      : writingCategories.some((option) => option.id === category)
        ? (category as WritingCategory)
        : 'all'

  return (
    <div>
      <header className="mb-14 max-w-prose">
        <h1 className="page-title">Publications</h1>
        <nav aria-label="Elsewhere" className="mt-6 flex flex-wrap gap-2">
          <Link href="/cv" className={quickLink}>
            CV
          </Link>
          <a href="https://redmonk.com/kholterhoff/" className={quickLink} target="_blank" rel="noopener noreferrer">
            RedMonk Blog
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

      <h2 className="section-title mb-6">All writing</h2>

      <WritingArchive
        items={items}
        categories={writingCategories}
        initialCategory={initialCategory}
        citations={citations}
      />

      <p className="mt-10 text-base text-muted">
        More technology writing:{' '}
        <a href="https://redmonk.com/kholterhoff/" className="prose-link" target="_blank" rel="noopener noreferrer">
          all posts at RedMonk
        </a>
        .
      </p>
    </div>
  )
}
