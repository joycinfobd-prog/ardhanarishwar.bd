import { ADMIN_ICONS } from '../../../lib/admin-icons';

// Serves admin PWA icon PNGs (192 / 512) decoded from embedded base64,
// since binary files cannot go through the GitHub text push.
export function GET(_req, { params }) {
  const size = String(params.size || '').replace(/\.png$/, '');
  const data = ADMIN_ICONS[size];
  if (!data) return new Response('Not found', { status: 404 });
  return new Response(Buffer.from(data, 'base64'), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
