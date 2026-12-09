/** Podcast and video appearances outside The MonkCast. Newest first. */
export interface Appearance {
  title: string
  show: string
  url: string
  role: 'Host' | 'Guest'
  year?: number
}

export const appearances: Appearance[] = [
  {
    title: 'How to Measure Incident Response Success with Honeycomb',
    show: 'EM360Tech Podcast',
    url: 'https://em360tech.com/podcasts/honeycomb-measuring-success-incident-response-program',
    role: 'Host',
  },
]
