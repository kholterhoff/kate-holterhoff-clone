/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Header images from Kate's RedMonk posts and MonkCast show notes.
    remotePatterns: [
      { protocol: 'https', hostname: 'redmonk.com', pathname: '/kholterhoff/files/**' },
      { protocol: 'https', hostname: 'redmonk.com', pathname: '/wp-content/uploads/**' },
    ],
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
