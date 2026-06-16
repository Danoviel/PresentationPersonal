import type { NextConfig } from "next";

// Parte 3.1: Optimización de imágenes
const nextConfig: NextConfig = {
  images: {
    // Formatos modernos para servir imágenes más livianas
    formats: ["image/avif", "image/webp"],
    // Tamaños según el dispositivo (responsive)
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Dominios externos autorizados para optimizar imágenes
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
