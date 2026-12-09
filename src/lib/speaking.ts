import type { MediaItem } from '@/components/MediaGrid'
import { appearances } from '@/content/podcasts'
import redmonk from '@/content/redmonk-videos.json'

/** Drop the "(Kate Holterhoff …)" suffix RedMonk adds to appearance post titles. */
function cleanTitle(title: string): string {
  return title.replace(/\s*\(Kate Holterhoff[^)]*\)\s*$/i, '')
}

export const byDate = (a: MediaItem, b: MediaItem) => b.date.localeCompare(a.date)

type Appearance = MediaItem & { kind: string }

const allAppearances: Appearance[] = [
  ...appearances.map(({ title, url, date, image, show, kind }) => ({ title, url, date, image, kind, eyebrow: show })),
  ...redmonk.appearances.map(({ title, url, date, image, kind }) => ({ title: cleanTitle(title), url, date, image, kind })),
]

const appearancesOfKind = (kind: string): MediaItem[] =>
  allAppearances
    .filter((entry) => entry.kind === kind)
    .map(({ kind: _kind, ...item }) => item)
    .sort(byDate)

/** Conference talks and keynotes, newest first. */
export const talks = appearancesOfKind('talk')

/** Podcast and webinar guest spots outside RedMonk, newest first. */
export const guestSpots = appearancesOfKind('guest')

/** RedMonk videos Kate appears in, newest first. */
export const redmonkVideos: MediaItem[] = redmonk.videos
  .map(({ title, url, date, image }) => ({ title, url, date, image }))
  .sort(byDate)
