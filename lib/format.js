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

// Stock quantity semantics: stockQty -1 = quantity not set (no limit, always
// available, no number shown), 0 = out of stock, >0 = pieces left.
// Falls back to the old stock boolean for rows/data without stockQty.
export function stockQtyOf(p) {
  if (p && typeof p.stockQty === 'number') return p.stockQty;
  return p && p.stock === false ? 0 : -1;
}

export function isInStock(p) {
  return stockQtyOf(p) !== 0;
}

export function bnNum(n) {
  return Number(n).toLocaleString('bn-BD');
}

// Label for the product page pill (always shown).
export function stockLabel(p) {
  const q = stockQtyOf(p);
  if (q === 0) return '● স্টক শেষ';
  if (q > 0 && q <= 5) return `● মাত্র ${bnNum(q)}টি বাকি`;
  return '● স্টকে আছে';
}

// Label for product cards: only urgency states, otherwise null (show nothing).
export function cardStockLabel(p) {
  const q = stockQtyOf(p);
  if (q === 0) return '● স্টক শেষ';
  if (q > 0 && q <= 5) return `● মাত্র ${bnNum(q)}টি বাকি`;
  return null;
}
