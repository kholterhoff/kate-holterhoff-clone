import { newsletter } from '@/lib/site'

interface NewsletterSignupProps {
  /** Tighter layout for the footer. */
  compact?: boolean
}

export default function NewsletterSignup({ compact = false }: NewsletterSignupProps) {
  if (!newsletter.action) {
    // Not configured yet: stay invisible on the live site, but leave a reminder in development.
    if (process.env.NODE_ENV !== 'production') {
      return (
        <p className="border border-dashed border-rule p-4 text-sm text-muted">
          Newsletter signup is hidden until <code>newsletter.action</code> is set in src/lib/site.ts.
        </p>
      )
    }
    return null
  }

  return (
    <section
      aria-labelledby={compact ? undefined : 'newsletter-heading'}
      aria-label={compact ? 'Newsletter signup' : undefined}
      className={compact ? '' : 'border-y border-rule py-12'}
      data-print-hidden
    >
      <div className={compact ? '' : 'mx-auto max-w-prose text-center'}>
        {compact ? (
          <p className="mb-3 text-base">Keep up with Kate&rsquo;s writing.</p>
        ) : (
          <>
            <h2 id="newsletter-heading" className="mb-3 text-3xl">
              Keep up with Kate&rsquo;s writing
            </h2>
            <p className="mb-6 text-muted">
              Sign up for the newsletter. You&rsquo;ll get an email only when there&rsquo;s news: a book
              deal, a story in print, a new essay. No regular schedule, no spam.
            </p>
          </>
        )}
        <form
          action={newsletter.action}
          method="post"
          className={`flex flex-col gap-3 sm:flex-row ${compact ? '' : 'sm:mx-auto sm:max-w-md'}`}
        >
          <label htmlFor={compact ? 'newsletter-email-footer' : 'newsletter-email'} className="sr-only">
            Email address
          </label>
          <input
            id={compact ? 'newsletter-email-footer' : 'newsletter-email'}
            type="email"
            name={newsletter.emailField}
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="field flex-1"
          />
          <button type="submit" className="button justify-center">
            Sign up
          </button>
        </form>
      </div>
    </section>
  )
}
