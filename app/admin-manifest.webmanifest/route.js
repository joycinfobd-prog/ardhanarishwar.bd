// Admin-only PWA manifest. Linked ONLY from app/admin/layout.js metadata,
// never from the public site, so customers never get an install prompt.
export function GET() {
  const manifest = {
    name: 'অর্ধনারীশ্বর অ্যাডমিন',
    short_name: 'অ্যাডমিন',
    description: 'অর্ধনারীশ্বর ওয়েবসাইটের অ্যাডমিন প্যানেল',
    lang: 'bn',
    start_url: '/admin',
    scope: '/admin',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#071a33',
    theme_color: '#071a33',
    icons: [
      { src: '/admin-icon/192v2', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/admin-icon/512v2', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/admin-icon/192-maskable-v2', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/admin-icon/512-maskable-v2', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
