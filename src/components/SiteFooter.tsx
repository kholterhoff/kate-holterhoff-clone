import Link from 'next/link'
import ExternalLink from '@/components/ExternalLink'
import HiddenOnHome from '@/components/HiddenOnHome'
import NewsletterSignup from '@/components/NewsletterSignup'
import { navItems, site } from '@/lib/site'
import { socialPlatforms } from '@/lib/social-platforms'

export default function SiteFooter() {
  return (
    <footer data-site-footer className="mt-24 border-t border-rule">
      <div className="mx-auto grid max-w-page gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-sm">
          {/* The homepage has its own, larger sign-up just above the footer. */}
          <HiddenOnHome>
            <NewsletterSignup compact />
          </HiddenOnHome>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[{ href: '/', label: 'Home' }, ...navItems].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-base text-muted transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="-mx-1.5 flex gap-2">
            {socialPlatforms.map((platform) => (
              <li key={platform.name}>
                <ExternalLink
                  href={platform.href}
                  rel="me"
                  className="block p-1.5 text-muted transition-colors hover:text-accent"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox={platform.viewBox} aria-hidden="true">
                    <path d={platform.path} fillRule={platform.fillRule} />
                  </svg>
                  <span className="sr-only">{platform.name}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="label">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
