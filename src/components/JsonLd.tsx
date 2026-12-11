import { jsonLd } from '@/lib/format'

/** A schema.org JSON-LD block for search engines and AI agents. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON built from site content, with "<" escaped by jsonLd()
      dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
    />
  )
}
