export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { categorySchema } from '../../../../lib/validate';
export async function GET() {
  return NextResponse.json(await prisma.category.findMany({ orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] }));
}
export async function POST(req) {
  const parsed = categorySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  try {
    return NextResponse.json(await prisma.category.create({ data: parsed.data }));
  } catch (e) {
    return NextResponse.json({ error: String(e.message || e) }, { status: 400 });
  }
}
