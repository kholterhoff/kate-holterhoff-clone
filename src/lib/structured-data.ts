/**
 * schema.org structured data. Search engines and AI agents read these to learn
 * who Kate is, what she's an authority on, and what she has published, so every
 * entry points back to the same Person (`personId`).
 */
import { pressHeadshot } from '@/components/Headshot'
import type { MediaItem } from '@/components/MediaGrid'
import {
  affiliations,
  almaMaters,
  employer,
  expertise,
  jobTitle,
  location,
  otherProfiles,
  summary,
} from '@/content/bio'
import type { Book } from '@/content/books'
import type { WritingEntry } from '@/content/writing'
import { site } from '@/lib/site'
import { orcid, socialPlatforms } from '@/lib/social-platforms'

const CONTEXT = 'https://schema.org'
export const personId = `${site.url}/#person`
const websiteId = `${site.url}/#website`
const kate = { '@id': personId }

/** Text without *italics* markers or [label](url) link syntax. */
export function plain(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '')
}

const absolute = (path: string) => (path.startsWith('http') ? path : `${site.url}${path}`)

export function personLd() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    honorificSuffix: 'Ph.D.',
    url: site.url,
    image: absolute(pressHeadshot.src),
    description: summary,
    jobTitle,
    worksFor: { '@type': 'Organization', name: employer.name, url: employer.url },
    affiliation: affiliations.map((org) => ({ '@type': 'CollegeOrUniversity', name: org.name })),
    alumniOf: almaMaters.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    knowsAbout: expertise,
    homeLocation: { '@type': 'Place', name: location },
    identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: orcid.id },
    sameAs: [...socialPlatforms.map((platform) => platform.href), ...otherProfiles.map((profile) => profile.url)],
  }
}

/** On every page: Kate, and the site as hers. */
export function siteLd() {
  return {
    '@context': CONTEXT,
    '@graph': [
      personLd(),
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: site.url,
        name: site.name,
        description: summary,
        author: kate,
        publisher: kate,
      },
    ],
  }
}

export function profilePageLd() {
  return {
    '@context': CONTEXT,
    '@type': 'ProfilePage',
    url: `${site.url}/about`,
    isPartOf: { '@id': websiteId },
    mainEntity: kate,
  }
}

export function bookLd(book: Book) {
  return {
    '@type': 'Book',
    name: book.title,
    author: kate,
    publisher: { '@type': 'Organization', name: book.publisher },
    datePublished: String(book.year),
    isbn: book.isbn,
    url: book.url,
    image: absolute(book.cover.src),
    description: plain(book.description),
    ...(book.honors?.length ? { award: book.honors } : {}),
    review: book.praise.map((praise) => ({
      '@type': 'Review',
      reviewBody: plain(praise.quote),
      author: {
        '@type': 'Person',
        name: praise.name,
        ...(praise.affiliation ? { affiliation: { '@type': 'Organization', name: praise.affiliation } } : {}),
      },
      ...(praise.url ? { url: praise.url } : {}),
    })),
  }
}

const workType: Record<string, string> = {
  articles: 'ScholarlyArticle',
  chapters: 'Chapter',
  'special-issues': 'PublicationIssue',
  edited: 'Book',
  reviews: 'ScholarlyArticle',
  'public-writing': 'Article',
}

/** One of Kate's articles, chapters, editions, reviews, or posts. */
export function workLd(entry: WritingEntry) {
  const isEdition = entry.cv === 'edited'
  const venue = entry.venue ? plain(entry.venue).replace(/^In /, '') : undefined
  return {
    '@type': entry.cv
      ? (workType[entry.cv] ?? 'CreativeWork')
      : entry.category === 'technology'
        ? 'BlogPosting'
        : 'Article',
    name: plain(entry.title),
    ...(entry.url ? { url: entry.url } : {}),
    datePublished: String(entry.year),
    ...(isEdition ? { editor: kate } : { author: kate }),
    ...(venue ? { isPartOf: { '@type': 'CreativeWork', name: venue } } : {}),
    ...(entry.cover ? { image: absolute(entry.cover) } : entry.image ? { image: entry.image } : {}),
  }
}

/** Everything on /publications: the books, then every other work. */
export function publicationsLd(books: Book[], works: WritingEntry[]) {
  return {
    '@context': CONTEXT,
    '@type': 'CollectionPage',
    url: `${site.url}/publications`,
    name: `Publications by ${site.name}`,
    about: kate,
    isPartOf: { '@id': websiteId },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [...books.map(bookLd), ...works.filter((w) => w.category !== 'books').map(workLd)].map(
        (item, index) => ({ '@type': 'ListItem', position: index + 1, item })
      ),
    },
  }
}

/**
 * Conference talks, as works Kate gave. Not schema.org Events: Google reads those as
 * upcoming events to list, and wants a venue, exact dates, and an organizer for each.
 */
export function talksLd(talks: MediaItem[]) {
  return {
    '@context': CONTEXT,
    '@type': 'ItemList',
    name: `Talks by ${site.name}`,
    itemListElement: talks.map((talk, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        genre: 'Talk',
        name: talk.title,
        datePublished: talk.date,
        ...(talk.url ? { url: talk.url } : {}),
        ...(talk.eyebrow ? { description: `Talk at ${talk.eyebrow}` } : {}),
        author: kate,
      },
    })),
  }
}
