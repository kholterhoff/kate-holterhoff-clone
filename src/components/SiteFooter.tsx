'use client'

import { usePathname } from 'next/navigation'
import NewsletterSignup from '@/components/NewsletterSignup'
import { socialPlatforms } from '@/lib/social-platforms'

export default function SiteFooter() {
  const year = new Date().getFullYear()
  // The homepage has its own, larger sign-up just above the footer.
  const isHome = usePathname() === '/'

  return (
    <footer data-site-footer className="mt-24 border-t border-rule">
      <div className="mx-auto grid max-w-page gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-sm">{isHome ? null : <NewsletterSignup compact />}</div>

        <div className="flex flex-col gap-5 md:items-end">
          <ul className="flex gap-5">
            {socialPlatforms.map((platform) => (
              <li key={platform.name}>
                <a
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="text-muted transition-colors hover:text-accent"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox={platform.viewBox} aria-hidden="true">
                    <path d={platform.path} fillRule={platform.fillRule} />
                  </svg>
                  <span className="sr-only">{platform.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="label">© {year} Kate Holterhoff</p>
        </div>
      </div>
    </footer>
  )
}
