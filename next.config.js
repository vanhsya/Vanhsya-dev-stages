/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Do not fail production builds on ESLint warnings while we clean up
    ignoreDuringBuilds: true,
  },
  // Ensure file tracing uses this project as the root to avoid lockfile confusion
  outputFileTracingRoot: __dirname,
};

module.exports = nextConfig;
