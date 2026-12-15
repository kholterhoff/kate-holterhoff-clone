/**
 * Who Kate is, in one place. The homepage, About page, metadata, structured
 * data, and llms.txt all read from here so every description of her matches.
 *
 * Text fields support *asterisks* for italics and [label](url) links.
 */

export const tagline = 'Kate Holterhoff writes about the intersections of art and science.'

export const jobTitle = 'Senior Industry Analyst'

export const employer = {
  name: 'RedMonk',
  url: 'https://redmonk.com',
  profile: 'https://redmonk.com/team/kate-holterhoff/',
}

/** The homepage introduction. */
export const intro = `${tagline} She is the author of two books on 19C speculative fiction and the history of science, and is a senior industry analyst at [RedMonk](${employer.profile}), where she researches and speaks about tech trends.`

/** One plain sentence or two, for meta descriptions and link previews. */
export const summary = `${tagline} She is a senior industry analyst at RedMonk and the author of two books on nineteenth-century speculative fiction and the history of science.`

/** For search results and link previews, which cut off around 155 characters. */
export const metaDescription =
  'Senior industry analyst at RedMonk and author of two books on Victorian speculative fiction and the history of science.'

/** For event programs, bylines, and press. */
export const shortBio = `${tagline} She is a senior industry analyst at RedMonk, where she researches and speaks about tech trends, and the author of two books on nineteenth-century speculative fiction and the history of science, most recently *Speculation and the Darwinian Method in British Romance Fiction, 1859–1914* (Ohio University Press, 2025).`

/** The full bio on the About page. */
export const longBio = [
  'Kate Holterhoff earned her Ph.D. in literary and cultural studies at Carnegie Mellon University in 2016. She taught at Saint Anselm College and the University of Massachusetts Dartmouth and held a Marion L. Brittain Postdoctoral Fellowship at the Georgia Institute of Technology, where she remains an [affiliated researcher](https://wcprogram.lmc.gatech.edu/people/person/kate-holterhoff). She is the author of two books, [*Speculation and the Darwinian Method in British Romance Fiction, 1859–1914*](https://www.ohioswallow.com/9780821425961/speculation-and-the-darwinian-method-in-british-romance-fiction-1859-1914/) (Ohio University Press, 2025) and [*Illustration in Fin-de-Siècle Transatlantic Romance Fiction*](https://www.routledge.com/Illustration-in-Fin-de-Siecle-Transatlantic-Romance-Fiction/Holterhoff/p/book/9780367862091) (Routledge, 2022). Her work has appeared in *Digital Humanities Quarterly*, *Configurations*, *English Literature in Transition, 1880–1920*, *Journal of Victorian Culture*, and *Journal of the History of Biology*, among other venues. Kate also directs [*Visual Haggard*](https://www.visualhaggard.org/), a digital archive of illustrations from H. Rider Haggard’s novels.',
  `Kate is now a senior industry analyst at [RedMonk](${employer.profile}), the developer-focused analyst firm, where she covers AI, frontend engineering, developer experience, and open source. She writes the blog [*console.log()*](https://redmonk.com/kholterhoff/) and hosts conversations on [The MonkCast](/speaking). Her writing on technology has also appeared in *CSS-Tricks* and *The Chronicle of Higher Education*. Kate lives in Atlanta.`,
]

/** Subjects she writes and speaks about, for structured data and llms.txt. */
export const expertise = [
  'AI-assisted software development',
  'Frontend engineering',
  'Developer experience',
  'Open source',
  'Developer tools and platforms',
  'Victorian literature',
  'Literature and science',
  'History of science',
  'Charles Darwin and evolutionary theory',
  'Book illustration',
  'H. Rider Haggard',
  'Digital humanities',
]

/** Universities she studied at; the degrees themselves are listed in cv.ts. */
export const almaMaters = ['Carnegie Mellon University', 'University of Cincinnati']

export const educationSummary =
  'She earned her Ph.D. at Carnegie Mellon University and her B.A. and M.A. at the University of Cincinnati.'

export const affiliations = [
  {
    name: 'Georgia Institute of Technology',
    role: 'Affiliated researcher; former Marion L. Brittain Postdoctoral Fellow',
  },
]

export const location = 'Atlanta, Georgia'

/** Profiles that describe Kate but aren't social links in the footer. */
export const otherProfiles = [
  { name: 'Wikidata', url: 'https://www.wikidata.org/wiki/Q96106085' },
  { name: 'Google Scholar', url: 'https://scholar.google.com/citations?user=4HNN1QgAAAAJ' },
  { name: 'RedMonk', url: employer.profile },
]
