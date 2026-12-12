import type { Metadata } from 'next'
import { metaDescription } from '@/content/bio'

export const site = {
  name: 'Kate Holterhoff',
  url: 'https://kateholterhoff.com',
  /** The homepage's title in search results and link previews. */
  title: 'Kate Holterhoff · Writer and Industry Analyst at RedMonk',
  description: metaDescription,
}

/** The share card drawn by src/app/opengraph-image.tsx. */
export const ogImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Kate Holterhoff: writing about the intersections of art and science',
}

/** Open Graph fields every page shares. */
export const sharedOpenGraph = { type: 'website', siteName: site.name, locale: 'en_US' } as const

export const twitterCreator = '@KateHolterhoff'

/**
 * Metadata for an inner page. Next replaces the layout's `openGraph` and `twitter`
 * objects wholesale, so each page must send its own title, description, and URL,
 * or link previews and crawlers treat every page as the homepage.
 */
export function pageMetadata({
  title,
  description,
  path,
}: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} · ${site.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title: fullTitle, description, url: path, images: [ogImage] },
    twitter: { card: 'summary_large_image', creator: twitterCreator, title: fullTitle, description, images: [ogImage] },
  }
}

/**
 * Newsletter signup, served by Buttondown (https://buttondown.com/kateholterhoff).
 * Leave `action` empty to hide the signup boxes.
 */
export const newsletter = {
  action: 'https://buttondown.com/api/emails/embed-subscribe/kateholterhoff',
  emailField: 'email',
}

export interface NavItem {
  href: string
  label: string
}

export const navItems: NavItem[] = [
  { href: '/publications', label: 'Publications' },
  { href: '/speaking', label: 'Public Speaking' },
  { href: '/about', label: 'About' },
]
