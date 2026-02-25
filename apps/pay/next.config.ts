import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@priv/common', '@priv/crypto'],
};

export default nextConfig;
