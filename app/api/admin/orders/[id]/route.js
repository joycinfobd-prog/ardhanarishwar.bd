export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { orderStatusSchema } from '../../../../../lib/validate';
export async function PATCH(req, { params }) {
  const parsed = orderStatusSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });
  return NextResponse.json(
    await prisma.order.update({ where: { id: Number(params.id) }, data: { status: parsed.data.status } })
  );
}
