/** Podcast and video appearances outside The MonkCast. Newest first. */
export interface Appearance {
  title: string
  show: string
  url: string
  role: 'Host' | 'Guest' | 'Speaker'
  year?: number
  /** Thumbnail saved in public/speaking/, 1200×630 or similar. */
  image?: string
}

export const appearances: Appearance[] = [
  {
    title: 'How to Measure Incident Response Success with Honeycomb',
    show: 'EM360Tech Podcast',
    url: 'https://em360tech.com/podcasts/honeycomb-measuring-success-incident-response-program',
    role: 'Host',
    year: 2023,
    image: '/speaking/em360-honeycomb-incident-response.webp',
  },
]
