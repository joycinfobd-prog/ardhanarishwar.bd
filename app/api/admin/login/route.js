export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { checkAdminPassword, createSessionToken, COOKIE_NAME } from '../../../../lib/auth';
import { loginSchema } from '../../../../lib/validate';

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });
  if (!(await checkAdminPassword(parsed.data.password))) {
    return NextResponse.json({ error: 'পাসওয়ার্ড ভুল' }, { status: 401 });
  }
  const token = await createSessionToken();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
