import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const KEY = 'fix-1mukhi-2026-12-21';
async function main() {
  const done = await prisma.setting.findUnique({ where: { key: KEY } });
  if (done) { console.log('fix-once already applied'); return; }
  await prisma.product.updateMany({ where: { slug: '1mukhi' }, data: { price: 18500, comparePrice: 22200 } });
  await prisma.product.updateMany({ where: { slug: '1mukhi-indian' }, data: { name: '১ মুখী রুদ্রাক্ষ (ইন্দোনেশিয়ান)', origin: 'ইন্দোনেশিয়া', price: 4250, comparePrice: 5100 } });
  await prisma.setting.create({ data: { key: KEY, value: 'done' } });
  console.log('fix-once applied: 1mukhi prices');
}
main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
