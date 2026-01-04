/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  api: {
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
}

module.exports = nextConfig
