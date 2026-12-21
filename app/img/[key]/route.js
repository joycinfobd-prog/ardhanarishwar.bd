import { BRACELET_IMAGES } from '../../../lib/bracelet-images';
import { LOGO_DATA } from '../../../lib/logo-data';

// Serves embedded product photos at /img/<key> so pages ship small HTML and
// browsers/CDN cache each image for a year instead of re-downloading base64
// data URIs inside every page.
export const dynamic = 'force-static';

export function generateStaticParams() {
  return [...Object.keys(BRACELET_IMAGES), 'logo'].map((key) => ({ key }));
}

export async function GET(_req, { params }) {
  const { key } = await params;
  const dataUri = key === 'logo' ? LOGO_DATA : BRACELET_IMAGES[key];
  if (!dataUri) return new Response('Not found', { status: 404 });
  const base64 = dataUri.slice(dataUri.indexOf(',') + 1);
  return new Response(Buffer.from(base64, 'base64'), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
