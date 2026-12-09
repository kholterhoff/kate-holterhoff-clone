import type { Metadata } from 'next'
import Link from 'next/link'
import NewsletterSignup from '@/components/NewsletterSignup'

export const metadata: Metadata = {
  title: 'Fiction',
  description:
    'Kate Holterhoff is writing upmarket speculative fiction where biology and technology collide.',
  alternates: { canonical: '/fiction' },
}

export default function FictionPage() {
  return (
    <div className="space-y-20">
      <section className="max-w-prose">
        <p className="label mb-4">Fiction</p>
        <h1 className="page-title">Where biology meets the machine</h1>
        <div className="space-y-5">
          <p>
            Kate is at work on a novel: upmarket speculative fiction about what happens when the
            living world and the technologies we build start to rewrite each other.
          </p>
          <p>
            The fiction grows out of years spent with the Victorian writers who first tried to
            imagine Darwin&rsquo;s theory as story. Her scholarship on that{' '}
            <Link href="/writing?category=books" className="prose-link">
              speculative tradition
            </Link>{' '}
            and her day job watching developers adopt AI and other new tools both feed the same
            question: how people make sense of change that is bigger than they are.
          </p>
          <p className="text-muted">
            News about the novel, including publication, will go out first to newsletter
            subscribers.
          </p>
        </div>
      </section>


      <NewsletterSignup />
    </div>
  )
}
