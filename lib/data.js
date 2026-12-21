import { prisma } from './db';
import seed from './seed-data.json';
import { resolveImage } from './bracelet-images';

export const DEFAULT_SETTINGS = {
  whatsapp: '',
  heroTitle: 'আসল রুদ্রাক্ষ, শিবের আশীর্বাদ',
  heroSubtitle:
    'নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ — ১ থেকে ১৩ মুখী, গণেশ ও গৌরীশংকর, আর হাতে গাঁথা মালা ও ব্রেসলেট।',
  announcement: '',
  deliveryText: 'সারা দেশে হোম ডেলিভারি · ক্যাশ অন ডেলিভারি',
  facebook: 'https://www.facebook.com/ardhanarishwar.bd',
};

function fallbackProducts() {
  return seed.products.map((p, i) => ({
    ...p,
    imageUrl: resolveImage(p.imageUrl),
    id: i + 1,
    categoryName: p.category,
  }));
}

export async function getProducts() {
  try {
    const rows = await prisma.product.findMany({
      where: { active: true },
      include: { category: true },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
    if (!rows.length) return fallbackProducts();
    return rows.map((r) => ({ ...r, imageUrl: resolveImage(r.imageUrl), categoryName: r.category?.name || '' }));
  } catch {
    return fallbackProducts();
  }
}

export async function getProductBySlug(slug) {
  const all = await getProducts();
  return all.find((p) => p.slug === slug) || null;
}

export async function getCategories() {
  try {
    const rows = await prisma.category.findMany({
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
    if (rows.length) return rows;
  } catch {}
  return seed.categories.map((c, i) => ({ ...c, id: i + 1 }));
}

export async function getSettings() {
  const out = { ...DEFAULT_SETTINGS };
  try {
    const rows = await prisma.setting.findMany();
    for (const r of rows) if (r.value) out[r.key] = r.value;
  } catch {}
  return out;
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
