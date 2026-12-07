import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920],
  },
  experimental: {
    optimizePackageImports: [],
  },
  allowedDevOrigins: ["m387f7exl1-3000.agent37.app", "*.agent37.app"],
};

export default nextConfig;
