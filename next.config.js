/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Do not fail production builds on ESLint warnings while we clean up
    ignoreDuringBuilds: true,
  },
  // Ensure file tracing uses this project as the root to avoid lockfile confusion
  outputFileTracingRoot: __dirname,
  // Configure image domains for Next.js Image component
  images: {
    domains: [
      'images.unsplash.com',
      'via.placeholder.com',
      'localhost',
      'vanhsya.com',
      'www.vanhsya.com'
    ],
    // Add remote patterns for better security
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
