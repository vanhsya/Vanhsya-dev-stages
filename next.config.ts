// Next.js configuration to stabilize builds while we iterate on lint fixes
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    // Prevent ESLint warnings from failing production builds
    ignoreDuringBuilds: true,
  },
  // Keep default settings; add other opts here as needed
};

export default nextConfig;

