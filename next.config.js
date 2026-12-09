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
      { source: '/analyst', destination: '/writing', permanent: true },
      { source: '/podcasts', destination: '/speaking', permanent: true },
    ]
  },
}

module.exports = nextConfig
