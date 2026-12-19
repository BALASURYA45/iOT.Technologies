import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  poweredByHeader: false,
  experimental: {
    devtoolSegmentExplorer: false,
  },
};

export default nextConfig;
