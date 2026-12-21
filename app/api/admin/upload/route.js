export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
export async function POST(req) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: 'Blob স্টোরেজ সেট করা নেই। ছবির URL বসান, অথবা Vercel-এ Blob স্টোর তৈরি করে BLOB_READ_WRITE_TOKEN যোগ করুন।' },
      { status: 501 }
    );
  }
  const form = await req.formData();
  const file = form.get('file');
  if (!file || typeof file === 'string') return NextResponse.json({ error: 'No file' }, { status: 400 });
  const { put } = await import('@vercel/blob');
  const blob = await put(`products/${Date.now()}-${file.name}`, file, { access: 'public' });
  return NextResponse.json({ url: blob.url });
}
