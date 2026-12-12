import type { Metadata } from 'next'
import Link from 'next/link'
import Headshot, { headshot } from '@/components/Headshot'
import JsonLd from '@/components/JsonLd'
import RichText from '@/components/RichText'
import { longBio, metaDescription, shortBio } from '@/content/bio'
import { profilePageLd } from '@/lib/structured-data'
import { orcid } from '@/lib/social-platforms'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: metaDescription,
  path: '/about',
})

export default function AboutPage() {
  return (
    <div className="grid gap-12 md:grid-cols-[1fr_18rem] md:gap-16">
      <JsonLd data={profilePageLd()} />
      <article className="max-w-prose">
        <p className="label mb-4">About</p>
        <h1 className="page-title">Kate Holterhoff</h1>

        <div className="space-y-5">
          {longBio.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>
              <RichText text={paragraph} links />
            </p>
          ))}
        </div>

        <section aria-labelledby="press-heading" className="mt-14 border-t border-rule pt-8">
          <h2 id="press-heading" className="section-title">
            Short bio
          </h2>
          <p className="mb-3 text-base text-muted">For event programs, bylines, and press.</p>
          <blockquote className="border-l-2 border-accent pl-5 text-base">
            <RichText text={shortBio} />
          </blockquote>
        </section>
      </article>

      <aside className="space-y-6">
        <Headshot sizes="(min-width: 768px) 288px, 320px" className="max-w-xs" />
        <ul className="space-y-3">
          <li>
            <a href={headshot.src} download="kate-holterhoff-headshot.png" className="action-link">
              Download headshot →
            </a>
          </li>
          <li>
            <Link href="/cv" className="action-link">
              Academic CV →
            </Link>
          </li>
          <li>
            <a href={orcid.href} className="action-link">
              ORCID →
            </a>
          </li>
        </ul>
      </aside>
    </div>
  )
}
