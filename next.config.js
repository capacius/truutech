/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath: '/truutech',
  trailingSlash: true,
}

module.exports = nextConfig
