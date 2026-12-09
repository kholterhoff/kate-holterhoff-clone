/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Header images from Kate's RedMonk posts.
    remotePatterns: [{ protocol: 'https', hostname: 'redmonk.com', pathname: '/kholterhoff/files/**' }],
  },
  async redirects() {
    // Keep links to the old site structure working.
    return [
      { source: '/academic', destination: '/cv', permanent: true },
      { source: '/analyst', destination: '/writing', permanent: true },
    ]
  },
}

module.exports = nextConfig
