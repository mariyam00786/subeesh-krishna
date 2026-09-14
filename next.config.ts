import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [32, 64, 96, 128, 256, 384, 512],
    qualities: [75, 82, 85],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
