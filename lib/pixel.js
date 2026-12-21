// Client-safe Meta Pixel helpers. No-ops when no Pixel ID is configured
// (window.fbq is only defined by components/MetaPixel.js when an ID is set).
export function pixelTrack(event, params) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', event, params || {});
  }
}

export function productParams(p, quantity = 1) {
  const params = {
    content_name: p.name,
    content_ids: [p.slug],
    content_type: 'product',
    contents: [{ id: p.slug, quantity }],
    num_items: quantity,
  };
  if (p.price) {
    params.value = Number(p.price) * quantity;
    params.currency = 'BDT';
  }
  return params;
}
