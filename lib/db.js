import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis;

function createClient() {
  try {
    return new PrismaClient({ log: ['error'] });
  } catch {
    // Client not generated / DB not set up yet: every query throws,
    // and callers fall back to seed data. On Vercel, postinstall runs
    // `prisma generate`, so the real client is used there.
    const fail = () => {
      throw new Error('Database not available');
    };
    return new Proxy(
      {},
      { get: () => new Proxy({}, { get: () => fail }) }
    );
  }
}

export const prisma = globalForPrisma.prisma || createClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
