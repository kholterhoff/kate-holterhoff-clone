import Image from 'next/image'
import ExternalLink from '@/components/ExternalLink'
import RichText from '@/components/RichText'
import type { Project } from '@/content/projects'

/** Kate's digital projects, each illustrated with a screenshot of its homepage. */
export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="divide-y divide-rule border-t border-rule">
      {projects.map((project) => (
        <li key={project.url} className="grid gap-6 py-10 md:grid-cols-[22rem_1fr] md:gap-10">
          {/* The title links too; this copy is for the mouse, so keyboard and screen readers skip it. */}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block self-start"
            aria-hidden
            tabIndex={-1}
          >
            <Image
              src={project.screenshot}
              alt=""
              width={1200}
              height={750}
              sizes="(min-width: 768px) 352px, 100vw"
              className="h-auto w-full border border-rule shadow-sm transition-opacity hover:opacity-90"
            />
          </a>
          <div className="min-w-0">
            <h3 className="text-xl leading-snug">
              <ExternalLink href={project.url} className="prose-link">
                <RichText text={project.title} />
              </ExternalLink>
            </h3>
            {project.role ? <p className="label mt-2">{project.role}</p> : null}
            <p className="mt-3 text-[1.0625rem] leading-relaxed">
              <RichText text={project.description} links />
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
