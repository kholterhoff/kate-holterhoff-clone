import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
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
    <div className="grid gap-12 md:grid-cols-[1fr_20rem] md:gap-16">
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

      <aside className="space-y-8 md:self-start">
        {/* Cut-out portrait standing in front of an arch in the accent wash. */}
        <div className="relative mx-auto max-w-xs pt-6">
          <div aria-hidden className="absolute inset-x-0 bottom-0 top-[18%] rounded-t-full bg-accent-wash" />
          <Image
            src="/kate-about-cutout.webp"
            alt="Portrait of Kate Holterhoff"
            width={900}
            height={1230}
            sizes="270px"
            className="relative mx-auto w-[84%]"
          />
        </div>
        <ul className="space-y-3">
          <li>
            <a href="/kate-holterhoff-headshot.jpg" download="kate-holterhoff-headshot.jpg" className="action-link">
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
