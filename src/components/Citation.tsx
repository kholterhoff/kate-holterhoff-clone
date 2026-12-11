import ExternalLink from '@/components/ExternalLink'
import RichText from '@/components/RichText'
import type { WritingEntry } from '@/content/writing'

function titleFormat(entry: WritingEntry): 'italic' | 'quoted' | 'plain' {
  if (entry.format) return entry.format
  return entry.cv === 'books' || entry.category === 'books' ? 'italic' : 'quoted'
}

/** Kate as she leads an entry, Chicago style. */
const KATE = 'Holterhoff, Kate'

/**
 * Who an entry is "by", for lists that show it. Editions of Linton's novels name
 * Kate's role in their details instead, since Linton is the author.
 */
function byline(entry: WritingEntry): string | null {
  if (entry.cv === 'edited') return null
  return entry.coEditors ? `${KATE}, and ${entry.coEditors}, eds.` : `${KATE}.`
}

/**
 * One entry in Chicago bibliography style. On the CV the author is left off (it's
 * Kate's own list); on Publications, where entries are filtered and regrouped,
 * `showAuthor` leads with her name:
 *   Journal article  “Title.” *Journal* 27, no. 3 (2019): 271–300.
 *   Chapter          “Title.” In *Book*, edited by Name, 44–71. Place: Publisher, 2020.
 *   Web / blog       “Title.” *Site*, May 31, 2018.
 *   Book             *Title*. Series. Place: Publisher, 2025.
 * The venue is followed by a space when the details start with a volume number,
 * otherwise by a comma.
 */
export default function Citation({ entry, showAuthor = false }: { entry: WritingEntry; showAuthor?: boolean }) {
  const format = titleFormat(entry)
  const author = showAuthor ? byline(entry) : null
  // Without a byline, the co-editors go in front of the venue instead.
  const venue =
    entry.coEditors && !author && entry.venue ? `Edited with ${entry.coEditors}. ${entry.venue}` : entry.venue
  // Don't add a period after a title that already ends in ? or !
  const stop = /[?!]\*?$/.test(entry.title) ? '' : '.'

  const titleText =
    format === 'quoted' ? (
      <>
        “<RichText text={entry.title.replace(/“/g, '‘').replace(/”/g, '’')} />
        {stop}”
      </>
    ) : format === 'italic' ? (
      <>
        <em>
          <RichText text={entry.title} />
        </em>
        {stop}
      </>
    ) : (
      <>
        <RichText text={entry.title} />
        {stop}
      </>
    )

  return (
    <span>
      {author ? `${author} ` : null}
      <ExternalLink href={entry.url} className="prose-link">
        {titleText}
      </ExternalLink>
      {venue ? (
        <>
          {' '}
          <RichText text={venue} />
          {entry.details && /^\d/.test(entry.details) ? '' : entry.details ? ',' : '.'}
        </>
      ) : null}
      {entry.details ? (
        <span className="text-muted">
          {' '}
          <RichText text={entry.details} />
        </span>
      ) : null}
    </span>
  )
}
