export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';
import { orderSchema } from '../../../lib/validate';

export async function POST(req) {
  const parsed = orderSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });
  const d = parsed.data;
  // productId may come from fallback data before DB seeding; verify it exists
  let productId = d.productId || null;
  let amount = 0;
  let product = null;
  if (productId) {
    product = await prisma.product.findUnique({ where: { id: productId } }).catch(() => null);
    if (!product) productId = null;
    else if (product.price) amount = product.price * d.quantity;
  }
  // Stock quantity: -1 = not set (no limit), 0 = out of stock, >0 = pieces left.
  if (product && product.stockQty === 0) {
    return NextResponse.json({ error: 'দুঃখিত, এই পণ্যটির স্টক শেষ হয়ে গেছে।' }, { status: 409 });
  }
  if (product && product.stockQty > 0 && d.quantity > product.stockQty) {
    return NextResponse.json(
      { error: `দুঃখিত, এই পণ্য মাত্র ${product.stockQty.toLocaleString('bn-BD')}টি আছে। পরিমাণ কমিয়ে আবার চেষ্টা করুন।` },
      { status: 409 }
    );
  }
  try {
    const order = await prisma.order.create({ data: { ...d, productId, amount } });
    // Decrement stock when a quantity is set; floor at 0 and sync the boolean.
    if (product && product.stockQty > 0) {
      const left = Math.max(0, product.stockQty - d.quantity);
      await prisma.product
        .update({ where: { id: product.id }, data: { stockQty: left, stock: left !== 0 } })
        .catch(() => {});
    }
    return NextResponse.json({ ok: true, id: order.id });
  } catch {
    return NextResponse.json({ error: 'DB unavailable' }, { status: 503 });
  }
}
