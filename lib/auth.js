import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

export const COOKIE_NAME = 'ardha_admin';

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error('AUTH_SECRET env is not set');
  return new TextEncoder().encode(s);
}

export async function createSessionToken() {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret());
}

export async function verifySessionToken(token) {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === 'admin';
  } catch {
    return false;
  }
}

// ADMIN_PASSWORD may be a bcrypt hash ($2a$/$2b$...) or a plain password.
export async function checkAdminPassword(input) {
  const stored = process.env.ADMIN_PASSWORD || '';
  if (!stored || !input) return false;
  if (stored.startsWith('$2')) return bcrypt.compare(input, stored);
  const a = Buffer.from(input);
  const b = Buffer.from(stored);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
