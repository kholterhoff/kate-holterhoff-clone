import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { safeHref } from '@/lib/format'

const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/

/** Gives each static text segment a key from its position; static text never reorders. */
function keyed(parts: string[], render: (part: string) => ReactNode): ReactNode[] {
  let position = 0
  return parts.map((part) => {
    position += 1
    return <Fragment key={position}>{render(part)}</Fragment>
  })
}

/** *asterisk* spans as italics. */
function italics(text: string): ReactNode[] {
  return keyed(text.split(/(\*[^*]+\*)/g), (part) =>
    part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em>{part.slice(1, -1)}</em> : part
  )
}

/** A [label](url) segment as a link, or plain text with italics. */
function linked(part: string): ReactNode {
  const match = part.match(LINK)
  const href = match ? safeHref(match[2]) : undefined
  if (!match || !href) return italics(part)
  return href.startsWith('/') ? (
    <Link href={href} className="prose-link">
      {italics(match[1])}
    </Link>
  ) : (
    <a href={href} className="prose-link">
      {italics(match[1])}
    </a>
  )
}

/**
 * Renders a string with *asterisk* spans as italics. With `links`, [label](url)
 * becomes a link too; that's only for Kate's own copy (bio.ts), never for text
 * from feeds or citation databases.
 */
export default function RichText({ text, links = false }: { text: string; links?: boolean }) {
  return <>{links ? keyed(text.split(/(\[[^\]]+\]\([^)\s]+\))/g), linked) : italics(text)}</>
}
