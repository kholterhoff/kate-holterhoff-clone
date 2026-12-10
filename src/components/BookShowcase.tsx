import Image from 'next/image'
import ExternalLink from '@/components/ExternalLink'
import RichText from '@/components/RichText'
import type { Book } from '@/content/books'

/** A book with its cover, a short description, and what reviewers have said. */
export default function BookShowcase({ book, priority = false }: { book: Book; priority?: boolean }) {
  return (
    <article className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
      <ExternalLink href={book.url} className="block self-start">
        <Image
          src={book.cover.src}
          alt={`Cover of ${book.title}`}
          width={book.cover.width}
          height={book.cover.height}
          priority={priority}
          sizes="(min-width: 768px) 224px, 60vw"
          className="mx-auto w-3/5 border border-rule shadow-sm md:w-full"
        />
      </ExternalLink>

      <div>
        <p className="label mb-2">
          {book.publisher} · {book.year}
        </p>
        <h3 className="mb-4 text-2xl italic leading-snug">
          <ExternalLink href={book.url} className="hover:text-accent">
            {book.title}
          </ExternalLink>
        </h3>
        {book.honors?.map((honor) => (
          <p key={honor} className="mb-4 border-l-2 border-accent pl-3 text-base font-medium text-accent">
            {honor}
          </p>
        ))}
        <p className="mb-6 max-w-prose text-muted">
          <RichText text={book.description} />
        </p>

        {book.praise.length > 0 ? (
          <ul className="space-y-5">
            {book.praise.map((item) => (
              <li key={item.name}>
                <figure className="border-l-2 border-accent pl-5">
                  <blockquote className="text-lg leading-relaxed">
                    “<RichText text={item.quote} />”
                  </blockquote>
                  <figcaption className="mt-1 text-base text-muted">
                    — {item.name}
                    {item.affiliation ? ` (${item.affiliation})` : ''},{' '}
                    <ExternalLink href={item.url} className="prose-link">
                      <RichText text={item.source} />
                    </ExternalLink>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}

        {book.alsoReviewedIn?.length ? (
          <p className="mt-6 text-base text-muted">
            {book.praise.length > 0 ? 'Also reviewed in ' : 'Reviewed in '}
            {book.alsoReviewedIn.map((review, index) => (
              <span key={review.source}>
                {index > 0 ? '; ' : ''}
                <ExternalLink href={review.url} className="prose-link">
                  <RichText text={review.source} />
                </ExternalLink>
              </span>
            ))}
            .
          </p>
        ) : null}
      </div>
    </article>
  )
}
