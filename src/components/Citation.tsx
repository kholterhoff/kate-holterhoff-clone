import RichText from '@/components/RichText'
import type { WritingEntry } from '@/content/writing'

function titleFormat(entry: WritingEntry): 'italic' | 'quoted' | 'plain' {
  if (entry.format) return entry.format
  return entry.cv === 'books' || entry.category === 'books' ? 'italic' : 'quoted'
}

/**
 * One entry in Chicago bibliography style, without the author (it's Kate's own list):
 *   Journal article  “Title.” *Journal* 27, no. 3 (2019): 271–300.
 *   Chapter          “Title.” In *Book*, edited by Name, 44–71. Place: Publisher, 2020.
 *   Web / blog       “Title.” *Site*, May 31, 2018.
 *   Book             *Title*. Series. Place: Publisher, 2025.
 * The venue is followed by a space when the details start with a volume number,
 * otherwise by a comma.
 */
export default function Citation({ entry }: { entry: WritingEntry }) {
  const format = titleFormat(entry)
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
      {entry.url ? (
        <a href={entry.url} className="prose-link" target="_blank" rel="noopener noreferrer">
          {titleText}
        </a>
      ) : (
        titleText
      )}
      {entry.venue ? (
        <>
          {' '}
          <RichText text={entry.venue} />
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
