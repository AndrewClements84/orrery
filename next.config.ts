import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default nextConfig;
