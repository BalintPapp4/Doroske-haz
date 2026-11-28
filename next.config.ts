import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // A fejlesztői jelző ne takarja a bemutatót
  devIndicators: false,
};

export default nextConfig;
