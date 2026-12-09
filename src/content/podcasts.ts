/**
 * Talks and appearances that RedMonk's appearances page doesn't list.
 * Everything RedMonk does list is pulled into redmonk-videos.json by
 * scripts/update-redmonk-videos.mjs, so only add outside items here.
 */
export interface Appearance {
  title: string
  /** Event or show. */
  show: string
  /** Leave out if the event page and recording are gone. */
  url?: string
  kind: 'talk' | 'guest'
  /** ISO date (YYYY-MM-DD) or year (YYYY). */
  date: string
  /** Image saved in public/speaking/, roughly 1200×630. */
  image?: string
}

export const appearances: Appearance[] = [
  {
    title: 'The Vibe Analyst’s Guide to AI Coding: From Autocomplete to Agent Orchestration',
    show: 'Stir Trek 2026',
    url: 'https://stirtrek.com/2026/03/26/2026-03-26-Kate_Holterhoff/',
    kind: 'talk',
    date: '2026-05-01',
    image: '/speaking/stir-trek-2026.jpg',
  },
  {
    title: 'Keynote, Developer Meetup',
    show: 'Dynatrace Perform 2026',
    url: 'https://community.dynatrace.com/t/developers-at-perform-2026-and-rock-star-awards/55009',
    kind: 'talk',
    date: '2026',
    image: '/speaking/dynatrace-perform-2026.jpg',
  },
  {
    title: 'Darwin, Science and Programming',
    show: 'The Code with Jason Podcast, ep. 286',
    url: 'https://www.codewithjason.com/podcast/18436675-286-darwin-science-and-programming-with-kate-holterhoff/',
    kind: 'guest',
    date: '2026-01-01',
    image: '/speaking/code-with-jason-286.jpg',
  },
  {
    title: 'What Is an Industry Analyst? A TL;DR for the Perplexed',
    show: 'Devnexus 2025',
    // The session page (devnexus.com/presentations/…) was removed after the
    // conference; add the recording here if one turns up.
    kind: 'talk',
    date: '2025',
    image: '/speaking/devnexus-2025.jpg',
  },
  {
    title: 'A 5-Minute History & Future of Platform Engineering',
    show: 'devopsdays Atlanta 2025, ignite talk',
    url: 'https://devopsdays.org/events/2025-atlanta/program/kate-holterhoff',
    kind: 'talk',
    date: '2025',
    image: '/speaking/devopsdays-atlanta-2025.jpg',
  },
]
