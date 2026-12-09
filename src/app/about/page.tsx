import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import RichText from '@/components/RichText'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Kate Holterhoff is a writer, a scholar of Victorian literature and science, and an industry analyst at RedMonk.',
  alternates: { canonical: '/about' },
}

const shortBio =
  'Kate Holterhoff writes about science, technology, and the imagination. She is an industry analyst at RedMonk and the author of two books on Victorian fiction and science, most recently *Speculation and the Darwinian Method in British Romance Fiction, 1859–1914* (Ohio University Press, 2025).'

export default function AboutPage() {
  return (
    <div className="grid gap-12 md:grid-cols-[1fr_18rem] md:gap-16">
      <article className="max-w-prose">
        <p className="label mb-4">About</p>
        <h1 className="page-title">Kate Holterhoff</h1>

        <div className="space-y-5">
          <p>
            Kate Holterhoff writes about how people imagine science and technology, from Darwin&rsquo;s
            Victorian readers to developers working with AI.
          </p>
          <p>
            She earned her Ph.D. in literary and cultural studies at Carnegie Mellon University in
            2016 and went on to be a Marion L. Brittain Postdoctoral Fellow at the Georgia Institute
            of Technology, where she remains an{' '}
            <a href="https://wcprogram.lmc.gatech.edu/people/person/kate-holterhoff" className="prose-link">
              affiliated researcher
            </a>
            . Her books,{' '}
            <a
              href="https://www.ohioswallow.com/9780821425961/speculation-and-the-darwinian-method-in-british-romance-fiction-1859-1914/"
              className="prose-link"
            >
              <em>Speculation and the Darwinian Method in British Romance Fiction, 1859–1914</em>
            </a>{' '}
            (Ohio University Press, 2025) and{' '}
            <a
              href="https://www.routledge.com/Illustration-in-Fin-de-Siecle-Transatlantic-Romance-Fiction/Holterhoff/p/book/9780367862091"
              className="prose-link"
            >
              <em>Illustration in Fin-de-Siècle Transatlantic Romance Fiction</em>
            </a>{' '}
            (Routledge, 2022), follow Victorian writers who used adventure stories to think through
            evolution, empire, and the image. She also directs{' '}
            <a href="https://www.visualhaggard.org/" className="prose-link">
              <em>Visual Haggard</em>
            </a>
            , a digital archive of illustrations from H. Rider Haggard&rsquo;s novels.
          </p>
          <p>
            Today she is an industry analyst at{' '}
            <a href="https://redmonk.com/team/kate-holterhoff/" className="prose-link">
              RedMonk
            </a>
            , the developer-focused analyst firm, where she covers frontend engineering, AI,
            developer experience, and open source. She writes the blog{' '}
            <a href="https://redmonk.com/kholterhoff/" className="prose-link">
              <em>console.log()</em>
            </a>{' '}
            and hosts conversations on{' '}
            <Link href="/speaking" className="prose-link">
              The MonkCast
            </Link>
            . Her writing on technology has also appeared in <em>CSS-Tricks</em> and{' '}
            <em>The Chronicle of Higher Education</em>.
          </p>
          <p>
            Before all that, she trained as a visual artist, earning a B.F.A. in fine art from the
            University of Cincinnati.
          </p>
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
        <Image
          src="/kate-profile-new.png"
          alt="Portrait of Kate Holterhoff"
          width={640}
          height={642}
          sizes="(min-width: 768px) 288px, 100vw"
          className="aspect-square w-full max-w-xs rounded-full border border-rule object-cover"
        />
        <ul className="space-y-3">
          <li>
            <a href="/kate-profile-new.png" download="kate-holterhoff-headshot.png" className="action-link">
              Download headshot →
            </a>
          </li>
          <li>
            <Link href="/cv" className="action-link">
              Academic CV →
            </Link>
          </li>
        </ul>
      </aside>
    </div>
  )
}
