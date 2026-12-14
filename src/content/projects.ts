/**
 * Kate's digital projects, shown under the "Digital projects" tab on /publications.
 * Screenshots are of each site's homepage, saved in public/projects/ at 1200×750.
 *
 * Text fields support *asterisks* for italics and [links](url).
 */

export interface Project {
  title: string
  url: string
  /** Kate's role, shown under the title when given. */
  role?: string
  description: string
  screenshot: string
}

export const projects: Project[] = [
  {
    title: 'The Generative AI Policy Landscape in Open Source',
    url: 'https://oss-ai-policies.netlify.app/',
    role: 'Author · RedMonk',
    description:
      'An interactive survey of how 88 open source foundations and projects are responding to AI-generated contributions: where each one stands, when policies appeared, the concerns behind them, disclosure rules, and a searchable directory of every policy. Kate introduced it in a [companion post](https://redmonk.com/kholterhoff/2026/02/26/generative-ai-policy-landscape-in-open-source/) on *console.log()*, her RedMonk blog.',
    screenshot: '/projects/oss-ai-policies.webp',
  },
  {
    title: '*Visual Haggard: The Illustration Archive*',
    url: 'https://www.visualhaggard.org/',
    role: 'Director and editor',
    description:
      'A scholarly digital archive of more than 2,000 illustrations from H. Rider Haggard’s novels, including *King Solomon’s Mines* and *She*, with bibliographic details for every edition, illustrator, and image. A federated archive with [NINES](https://nines.org/).',
    screenshot: '/projects/visual-haggard.webp',
  },
]
