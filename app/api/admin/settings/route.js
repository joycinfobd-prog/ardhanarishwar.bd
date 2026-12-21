export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { settingsSchema } from '../../../../lib/validate';
import { DEFAULT_SETTINGS } from '../../../../lib/data';
export async function GET() {
  const out = { ...DEFAULT_SETTINGS };
  for (const r of await prisma.setting.findMany()) out[r.key] = r.value;
  return NextResponse.json(out);
}
export async function PUT(req) {
  const parsed = settingsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });
  for (const [key, value] of Object.entries(parsed.data)) {
    await prisma.setting.upsert({ where: { key }, create: { key, value }, update: { value } });
  }
  return NextResponse.json({ ok: true });
}
