import type { ReactNode } from 'react'
import { safeHref } from '@/lib/format'

interface ExternalLinkProps {
  /** When missing or unsafe, the children render as plain content. */
  href?: string
  className?: string
  rel?: string
  children: ReactNode
}

/** A link that opens in a new tab, or just its content when there's nothing (safe) to link to. */
export default function ExternalLink({ href, className, rel, children }: ExternalLinkProps) {
  const safe = safeHref(href)
  if (!safe) return <>{children}</>
  return (
    <a href={safe} className={className} target="_blank" rel={['noopener noreferrer', rel].filter(Boolean).join(' ')}>
      {children}
    </a>
  )
}
