/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  assets: {
    unoptimized: true, // Required for static export
  },
  trailingSlash: true, // GitHub Pages compatibility
}

module.exports = nextConfig

