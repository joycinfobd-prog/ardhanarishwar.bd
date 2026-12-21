// Pure formatting helpers — no imports, safe for client components.
// (lib/data.js pulls in seed data + Prisma; importing it from ui.js used to
// drag ~1.2MB into the catalog client bundle.)
export function formatPrice(n) {
  return `৳${Number(n).toLocaleString('bn-BD')}`;
}

export function priceText(p) {
  return p.price ? formatPrice(p.price) : 'দাম জানতে ইনবক্স করুন';
}

// Actual discount % off the compare price (compare = price + 20% => ~17% off).
export function discountPercent(p) {
  if (!p.price || !p.comparePrice || p.comparePrice <= p.price) return null;
  return Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100);
}

export function orderLink(settings, productName, price) {
  const priceLine = price ? ` ওয়েবসাইটে দাম দেখেছি ${formatPrice(price)}।` : '';
  const msg = encodeURIComponent(
    `আসসালামু আলাইকুম, আমি "${productName}" সম্পর্কে জানতে / অর্ডার করতে চাই।${priceLine}`
  );
  const num = (settings.whatsapp || '').replace(/[^0-9]/g, '');
  if (num) return `https://wa.me/${num}?text=${msg}`;
  return 'https://m.me/ardhanarishwar.bd';
}
