import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CopyButton from '@/components/CopyButton'
import { pressHeadshot } from '@/components/Headshot'
import JsonLd from '@/components/JsonLd'
import RichText from '@/components/RichText'
import { longBio, metaDescription, shortBio } from '@/content/bio'
import { plain, profilePageLd } from '@/lib/structured-data'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: metaDescription,
  path: '/about',
})

export default function AboutPage() {
  return (
    <div className="grid gap-12 md:grid-cols-[1fr_24rem] md:gap-14">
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
            Press kit
          </h2>
          <p className="mb-3 text-base text-muted">A short bio and headshot for event programs, bylines, and press.</p>
          <blockquote className="border-l-2 border-accent pl-5 text-base">
            <RichText text={shortBio} />
          </blockquote>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CopyButton text={plain(shortBio)} label="Copy bio" />
            <a href={pressHeadshot.src} download="kate-holterhoff-headshot.jpg" className="action-link">
              Download headshot →
            </a>
          </div>
        </section>
      </article>

      <aside className="space-y-8 md:mt-10 md:self-start">
        {/* Cut-out portrait standing in front of an arch in the accent wash. */}
        <div className="relative mx-auto max-w-sm pt-6 md:max-w-none">
          <div aria-hidden className="absolute inset-x-0 bottom-0 top-[18%] rounded-t-full bg-accent-wash" />
          <Image
            src="/kate-about-cutout.webp"
            alt="Portrait of Kate Holterhoff"
            width={900}
            height={1230}
            priority
            sizes="(min-width: 768px) 340px, 320px"
            className="relative mx-auto w-[86%]"
          />
        </div>
        <Link href="/cv" className="action-link block">
          Academic CV →
        </Link>
      </aside>
    </div>
  )
}
