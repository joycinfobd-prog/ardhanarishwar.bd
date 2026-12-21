/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];
const nextConfig = {
  compress: true,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Product photos proxied from GitHub: let browsers/CDN cache them
      { source: '/products/:file', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
  // Product photos already live in this repo's images/ folder; serve them at /products/*
  async rewrites() {
    return [{ source: '/products/:file', destination: 'https://raw.githubusercontent.com/joycinfobd-prog/ardhanarishwar.bd/main/images/:file' }];
  },
};
export default nextConfig;
