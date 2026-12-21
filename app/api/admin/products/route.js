export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { productSchema } from '../../../../lib/validate';

export async function GET() {
  const rows = await prisma.product.findMany({
    include: { category: true },
    orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
  });
  return NextResponse.json(rows);
}
export async function POST(req) {
  const parsed = productSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  try {
    const row = await prisma.product.create({ data: parsed.data });
    return NextResponse.json(row);
  } catch (e) {
    return NextResponse.json({ error: String(e.message || e) }, { status: 400 });
  }
}
