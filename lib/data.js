import { prisma } from './db';
import seed from './seed-data.json';
import { resolveImage } from './image-url';
import { formatPrice } from './format';
export { formatPrice, priceText, discountPercent, orderLink, stockQtyOf, isInStock, stockLabel, cardStockLabel, bnNum } from './format';

export const DEFAULT_SETTINGS = {
  whatsapp: '',
  heroTitle: 'আসল রুদ্রাক্ষ, শিবের আশীর্বাদ',
  heroSubtitle:
    'নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ — ১ থেকে ১৩ মুখী, গণেশ ও গৌরীশংকর, আর হাতে গাঁথা মালা ও ব্রেসলেট।',
  announcement: '',
  deliveryText: 'সারা দেশে হোম ডেলিভারি · ক্যাশ অন ডেলিভারি',
  facebook: 'https://www.facebook.com/ardhanarishwar.bd',
  metaPixelId: '',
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
  if (!out.metaPixelId && process.env.NEXT_PUBLIC_META_PIXEL_ID) {
    out.metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  }
  return out;
}

