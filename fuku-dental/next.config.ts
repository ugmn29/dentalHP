import { readdirSync } from "node:fs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    PAGE_IMAGE_JPGS: JSON.stringify(
      readdirSync('public/images/pages', { recursive: true, encoding: 'utf8' })
        .filter(name => name.endsWith('.jpg'))
        .map(name => '/images/pages/' + name.replaceAll('\\', '/').normalize('NFC'))
        .sort(),
    ),
  },
  output: 'export', // Cloudflare Pages用の静的エクスポート
  reactCompiler: true,
  images: {
    unoptimized: true, // 静的エクスポートでは画像最適化を無効化
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.microcms-assets.io',
      },
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
