import type { Metadata } from 'next'
import { Newsreader } from 'next/font/google'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import { site } from '@/lib/site'
import { socialPlatforms } from '@/lib/social-platforms'
import './globals.css'

const serif = Newsreader({
  variable: '--font-serif',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, Writer`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: 'website',
    siteName: site.name,
    url: site.url,
    title: site.name,
    description: site.description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@KateHolterhoff',
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}/kate-profile-new.png`,
  description: site.description,
  jobTitle: 'Writer and Senior Industry Analyst',
  worksFor: { '@type': 'Organization', name: 'RedMonk', url: 'https://redmonk.com' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Carnegie Mellon University' },
    { '@type': 'CollegeOrUniversity', name: 'University of Cincinnati' },
  ],
  sameAs: [...socialPlatforms.map((platform) => platform.href), 'https://redmonk.com/team/kate-holterhoff/'],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={serif.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from site config
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-paper focus:p-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto w-full max-w-page flex-1 px-5 pt-12 sm:px-8 sm:pt-16">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
