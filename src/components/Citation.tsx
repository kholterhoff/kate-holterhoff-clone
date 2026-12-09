import RichText from '@/components/RichText'
import type { WritingEntry } from '@/content/writing'

function titleFormat(entry: WritingEntry): 'italic' | 'quoted' | 'plain' {
  if (entry.format) return entry.format
  return entry.cv === 'books' || entry.category === 'books' ? 'italic' : 'quoted'
}

/** One bibliography-style line: Title. Venue. Details. */
export default function Citation({ entry }: { entry: WritingEntry }) {
  const format = titleFormat(entry)
  // Don't add a period after a title that already ends in ? or !
  const stop = /[?!]\*?$/.test(entry.title) ? '' : '.'

  const titleText =
    format === 'quoted' ? (
      <>
        “<RichText text={entry.title} />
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
      <RichText text={entry.title} />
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
          <RichText text={entry.venue} />.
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
