import type { Metadata } from 'next'
import Citation from '@/components/Citation'
import PrintButton from '@/components/PrintButton'
import RichText from '@/components/RichText'
import { appointments, courses, education, researchAreas } from '@/content/cv'
import { cvSections, entriesForCv } from '@/content/writing'
import { orcid, orcidIconPath } from '@/lib/social-platforms'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Academic CV',
  description:
    'Academic CV of Kate Holterhoff: appointments, education, publications, digital humanities work, and teaching.',
  path: '/cv',
})

function Rows({ rows }: { rows: { label: string; years: string }[] }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {rows.map((row) => (
        <li key={row.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
          <span>
            <RichText text={row.label} />
          </span>
          <span className="meta sm:whitespace-nowrap">{row.years}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CvPage() {
  return (
    <div className="max-w-[48rem]">
      <header className="mb-12">
        <p className="label mb-4">Curriculum vitae</p>
        <h1 className="page-title">Kate Holterhoff, Ph.D.</h1>
        <p className="-mt-4 mb-8 flex items-center gap-2 text-base">
          <svg className="h-4 w-4 shrink-0 text-accent" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d={orcidIconPath} fillRule="evenodd" />
          </svg>
          <span className="sr-only">ORCID iD:</span>
          <a href={orcid.href} className="prose-link">
            {orcid.href}
          </a>
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3" data-print-hidden>
          <PrintButton />
          <span className="text-base text-muted">Use your browser&rsquo;s print dialog to save as a PDF.</span>
        </div>
      </header>

      <div className="space-y-14">
        <section aria-labelledby="research">
          <h2 id="research" className="section-title">
            Research areas
          </h2>
          <p>{researchAreas.join(' · ')}</p>
        </section>

        <section aria-labelledby="appointments">
          <h2 id="appointments" className="section-title">
            Professional appointments
          </h2>
          <Rows rows={appointments.map((row) => ({ label: row.role, years: row.years }))} />
        </section>

        <section aria-labelledby="education">
          <h2 id="education" className="section-title">
            Education
          </h2>
          <Rows rows={education.map((row) => ({ label: row.degree, years: row.years }))} />
        </section>

        <section aria-labelledby="publications">
          <h2 id="publications" className="section-title">
            Publications
          </h2>
          <div className="space-y-10">
            {cvSections.map((section) => {
              const entries = entriesForCv(section.id)
              if (entries.length === 0) return null
              return (
                <section key={section.id} aria-labelledby={`pubs-${section.id}`}>
                  <h3 id={`pubs-${section.id}`} className="label mb-4">
                    {section.label}
                  </h3>
                  <ul className="space-y-4 text-[1.0625rem]">
                    {entries.map((entry) => (
                      <li key={entry.title} className="pl-6 -indent-6">
                        <Citation entry={entry} />
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="digital-humanities">
          <h2 id="digital-humanities" className="section-title">
            Digital humanities
          </h2>
          <h3 className="mb-2 text-xl">
            <a href="https://www.visualhaggard.org/" className="prose-link">
              <em>Visual Haggard: The Illustration Archive</em>
            </a>
            <span className="label ml-3">Director &amp; Editor</span>
          </h3>
          <p>
            A digital archive that preserves, centralizes, and improves access to the illustrations
            from H. Rider Haggard&rsquo;s novels, making them available in high resolution on any
            device. The site holds 2,179 illustrations and is a federated archive with{' '}
            <a href="https://nines.org/" className="prose-link">
              NINES, the Networked Infrastructure for Nineteenth-Century Electronic Scholarship
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="teaching">
          <h2 id="teaching" className="section-title">
            Courses taught
          </h2>
          <div className="space-y-8">
            {courses.map((group) => (
              <section key={group.institution} aria-label={group.institution}>
                <h3 className="label mb-3">{group.institution}</h3>
                <ul className="divide-y divide-rule border-y border-rule">
                  {group.courses.map((course) => (
                    <li
                      key={`${course.code}-${course.title}`}
                      className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr_auto] sm:gap-6"
                    >
                      <span className="meta">{course.code}</span>
                      <span>
                        {course.url ? (
                          <a href={course.url} className="prose-link">
                            <RichText text={course.title} />
                          </a>
                        ) : (
                          <RichText text={course.title} />
                        )}
                      </span>
                      <span className="meta">{course.years}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
