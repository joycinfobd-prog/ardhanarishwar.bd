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
  if (productId) {
    const product = await prisma.product.findUnique({ where: { id: productId } }).catch(() => null);
    if (!product) productId = null;
    else if (product.price) amount = product.price * d.quantity;
  }
  try {
    const order = await prisma.order.create({ data: { ...d, productId, amount } });
    return NextResponse.json({ ok: true, id: order.id });
  } catch {
    return NextResponse.json({ error: 'DB unavailable' }, { status: 503 });
  }
}
