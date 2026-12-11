/**
 * llms.txt (https://llmstxt.org): a plain Markdown summary of who Kate is and
 * where to find her work, for AI agents. llms-full.txt adds every publication,
 * talk, and citing work.
 */
import {
  educationSummary,
  employer,
  expertise,
  jobTitle,
  location,
  longBio,
  otherProfiles,
  shortBio,
} from '@/content/bio'
import { books } from '@/content/books'
import { citations } from '@/content/citations'
import { cvSections, type WritingEntry, writing } from '@/content/writing'
import { getRedMonkPosts } from '@/lib/feeds'
import { site } from '@/lib/site'
import { orcid, socialPlatforms } from '@/lib/social-platforms'
import { talks } from '@/lib/speaking'

/** Turns site-relative links absolute, so the Markdown works out of context. */
const md = (text: string) => text.replace(/\]\(\//g, `](${site.url}/`)

const link = (label: string, url?: string) => (url ? `[${label}](${url})` : label)

function header(): string[] {
  return [
    `# ${site.name}`,
    '',
    `> ${md(shortBio)}`,
    '',
    `${site.name}, Ph.D., is a ${jobTitle.toLowerCase()} at ${employer.name} and is based in ${location}. ${educationSummary}`,
    '',
    'Areas of expertise:',
    '',
    ...expertise.map((topic) => `- ${topic}`),
    '',
  ]
}

function pages(): string[] {
  return [
    '## Pages',
    '',
    `- ${link('About', `${site.url}/about`)}: full biography and press bio`,
    `- ${link('Publications', `${site.url}/publications`)}: books, technology writing, and academic work, plus works that cite her`,
    `- ${link('Speaking', `${site.url}/speaking`)}: conference talks, The MonkCast, and RedMonk videos`,
    `- ${link('CV', `${site.url}/cv`)}: curriculum vitae`,
    `- ${link('Full detail for agents', `${site.url}/llms-full.txt`)}: every publication, talk, and citing work in one file`,
    '',
  ]
}

function bookList(): string[] {
  return [
    '## Books',
    '',
    ...books.map(
      (book) =>
        `- ${link(`*${book.title}*`, book.url)} (${book.publisher}, ${book.year}; ISBN ${book.isbn})${book.honors?.length ? `. ${book.honors.join('; ')}.` : ''}`
    ),
    '',
  ]
}

function profiles(): string[] {
  return [
    '## Profiles',
    '',
    `- ${link('ORCID', orcid.href)}`,
    ...otherProfiles.map((profile) => `- ${link(profile.name, profile.url)}`),
    ...socialPlatforms
      .filter((platform) => platform.href !== orcid.href)
      .map((platform) => `- ${link(platform.name, platform.href)}`),
    '',
  ]
}

export function llmsTxt(): string {
  return [...header(), ...pages(), ...bookList(), ...profiles()].join('\n')
}

const entryLine = (entry: WritingEntry) =>
  `- ${link(entry.title, entry.url)}${entry.venue ? `. ${entry.venue}` : ''}${entry.details ? `, ${entry.details}` : `, ${entry.year}.`}`

export async function llmsFullTxt(): Promise<string> {
  const posts = await getRedMonkPosts(20)
  const sections = cvSections.flatMap(({ id, label }) => {
    const entries = writing.filter((entry) => entry.cv === id)
    return entries.length ? [`### ${label}`, '', ...entries.map(entryLine), ''] : []
  })
  const uncategorized = writing.filter((entry) => !entry.cv && entry.category !== 'books')

  return [
    ...header(),
    '## Biography',
    '',
    ...longBio.map((paragraph) => `${md(paragraph)}\n`),
    ...pages(),
    ...bookList(),
    '## Publications',
    '',
    ...sections,
    ...(uncategorized.length ? ['### Technology writing', '', ...uncategorized.map(entryLine), ''] : []),
    `### Recent posts on *console.log()*, ${employer.name}`,
    '',
    ...posts.map((post) => `- ${link(post.title, post.link)} (${post.date.slice(0, 10)})`),
    '',
    '## Talks',
    '',
    ...talks.map((talk) => `- ${link(talk.title, talk.url)}${talk.eyebrow ? `. ${talk.eyebrow}` : ''}, ${talk.date}`),
    '',
    `## Cited by (${citations.length} works)`,
    '',
    ...citations.map(
      (work) =>
        `- ${work.authors.join(', ')}. ${link(work.title, work.url)}${work.venue ? `. ${work.venue}` : ''}${work.year ? `, ${work.year}` : ''}. Cites: ${work.cites.join('; ')}.`
    ),
    '',
    ...profiles(),
  ].join('\n')
}

export const textResponse = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
