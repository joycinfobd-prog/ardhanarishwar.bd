export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { categorySchema } from '../../../../../lib/validate';
export async function PUT(req, { params }) {
  const parsed = categorySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  try {
    return NextResponse.json(await prisma.category.update({ where: { id: Number(params.id) }, data: parsed.data }));
  } catch (e) {
    return NextResponse.json({ error: String(e.message || e) }, { status: 400 });
  }
}
export async function DELETE(_, { params }) {
  await prisma.category.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ ok: true });
}
