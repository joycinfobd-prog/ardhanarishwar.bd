export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { productSchema } from '../../../../../lib/validate';

export async function GET(_, { params }) {
  const row = await prisma.product.findUnique({ where: { id: Number(params.id) } });
  return row ? NextResponse.json(row) : NextResponse.json({ error: 'Not found' }, { status: 404 });
}
export async function PUT(req, { params }) {
  const parsed = productSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  try {
    const row = await prisma.product.update({ where: { id: Number(params.id) }, data: parsed.data });
    return NextResponse.json(row);
  } catch (e) {
    return NextResponse.json({ error: String(e.message || e) }, { status: 400 });
  }
}
export async function DELETE(_, { params }) {
  await prisma.product.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ ok: true });
}
