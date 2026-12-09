import { Fragment } from 'react'

/** Renders a string with *asterisk* spans as italics. */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: static text segments never reorder
          <em key={index}>{part.slice(1, -1)}</em>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: static text segments never reorder
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </>
  )
}
