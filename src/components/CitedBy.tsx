import { Fragment } from 'react'
import ExternalLink from '@/components/ExternalLink'
import RichText from '@/components/RichText'
import { type Citation, chicagoCitation, citedWork } from '@/content/citations'

/** Works by other scholars that cite Kate, by year, in Chicago style. */
export default function CitedBy({ citations }: { citations: Citation[] }) {
  const years = [...new Set(citations.map((c) => c.year))].sort((a, b) => b - a)
  return (
    <div>
      <p className="mb-8 max-w-prose text-muted">
        Work by other scholars that cites Kate&rsquo;s research, {citations.length} in all, gathered from Google
        Scholar, OpenAlex, and arXiv.
      </p>
      <div className="divide-y divide-rule border-t border-rule">
        {years.map((year) => (
          <section key={year} aria-labelledby={`cited-${year}`} className="grid gap-4 py-8 md:grid-cols-[6rem_1fr]">
            <h3 id={`cited-${year}`} className="meta">
              {year || 'Undated'}
            </h3>
            <ul className="space-y-6">
              {citations
                .filter((c) => c.year === year)
                .map((c) => {
                  const chicago = chicagoCitation(c)
                  return (
                    <li key={`${c.title}-${c.authors[0]}`}>
                      <p className="text-[1.0625rem] leading-relaxed">
                        {chicago.authors}{' '}
                        <ExternalLink href={c.url} className="prose-link">
                          <RichText text={chicago.title} />
                        </ExternalLink>{' '}
                        <span className="text-muted">
                          <RichText text={chicago.rest} />
                        </span>
                      </p>
                      <p className="meta mt-1">
                        Cites{' '}
                        {c.cites.map(citedWork).map((work, i) => (
                          <Fragment key={work.label}>
                            {i > 0 ? ' and ' : null}
                            <ExternalLink href={work.url} className="prose-link">
                              <RichText text={work.label} />
                            </ExternalLink>
                          </Fragment>
                        ))}
                      </p>
                    </li>
                  )
                })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
