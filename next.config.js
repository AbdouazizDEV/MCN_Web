const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['your-supabase-url.supabase.co', 'cloudinary.com'],
  },
  experimental: {
    // serverActions est activé par défaut dans Next.js 15+
  },
};

module.exports = withPWA(nextConfig);

