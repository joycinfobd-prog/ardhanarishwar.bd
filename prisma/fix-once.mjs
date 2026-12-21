import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const KEY = 'fix-5mukhi-order-2026-12-21';
async function main() {
  const done = await prisma.setting.findUnique({ where: { key: KEY } });
  if (done) { console.log('fix-once already applied'); return; }
  await prisma.product.updateMany({ where: { slug: '5mukhi-premium' }, data: { sortOrder: 6, price: 250, comparePrice: 300 } });
  await prisma.product.updateMany({ where: { slug: '5mukhi-khosha' }, data: { sortOrder: 17 } });
  await prisma.setting.create({ data: { key: KEY, value: 'done' } });
  console.log('fix-once applied: 1mukhi prices');
}
main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
