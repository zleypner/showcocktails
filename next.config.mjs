/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Use modern remotePatterns instead of deprecated domains
    remotePatterns: [],
    // Optimize with modern formats
    formats: ['image/avif', 'image/webp'],
    // Device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // Image sizes for smaller images
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Minimize memory usage during optimization
    minimumCacheTTL: 60,
  },
};

export default nextConfig;
