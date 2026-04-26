/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // basePath: '/truu-tech', // uncomment if hosting at github.io/truu-tech subdirectory
  trailingSlash: true,
}

module.exports = nextConfig
