import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 82],
  },
  // A fejlesztői jelző ne takarja a bemutatót
  devIndicators: false,
};

export default nextConfig;
