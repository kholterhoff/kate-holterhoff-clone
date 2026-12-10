/**
 * Content Security Policy. Next.js inlines small bootstrap scripts and styles,
 * so 'unsafe-inline' stays for those; everything else is limited to this site,
 * plus the Buttondown form. Images from redmonk.com reach the browser through
 * the image optimizer (/_next/image or Netlify's /.netlify/images), so they're same-origin.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self' https://buttondown.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Header images from Kate's RedMonk posts and MonkCast show notes.
    remotePatterns: [
      { protocol: 'https', hostname: 'redmonk.com', pathname: '/kholterhoff/files/**' },
      { protocol: 'https', hostname: 'redmonk.com', pathname: '/wp-content/uploads/**' },
    ],
  },
  async headers() {
    // The dev server needs eval for hot reloading, so the policy applies to production builds only.
    if (process.env.NODE_ENV !== 'production') return []
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  async redirects() {
    // Keep links to the old site structure working.
    return [
      { source: '/academic', destination: '/cv', permanent: true },
      { source: '/analyst', destination: '/publications', permanent: true },
      { source: '/writing', destination: '/publications', permanent: true },
      { source: '/podcasts', destination: '/speaking', permanent: true },
      // Temporary while there is no published fiction; restore src/app/fiction from git when there is.
      { source: '/fiction', destination: '/publications', permanent: false },
    ]
  },
}

module.exports = nextConfig
