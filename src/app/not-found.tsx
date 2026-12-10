import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-prose">
      <p className="label mb-4">404</p>
      <h1 className="page-title">This page doesn&rsquo;t exist</h1>
      <p className="text-muted">
        It may have moved in the site redesign. Try the{' '}
        <Link href="/publications" className="prose-link">
          writing archive
        </Link>{' '}
        or go back to the{' '}
        <Link href="/" className="prose-link">
          home page
        </Link>
        .
      </p>
    </div>
  )
}
