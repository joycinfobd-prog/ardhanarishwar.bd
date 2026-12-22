import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const KEY = 'fix-stock-qty-2026-12-22';
async function main() {
  const done = await prisma.setting.findUnique({ where: { key: KEY } });
  if (done) { console.log('fix-once already applied'); return; }
  // stockQty semantics: -1 = quantity not set (no limit), 0 = out of stock, >0 = pieces left.
  // New column defaults to -1 for every existing row; products that were marked
  // out of stock (stock=false) must become 0. In-stock products stay -1 until
  // Joy sets a real quantity in admin — no quantity is invented here.
  const res = await prisma.product.updateMany({
    where: { stock: false, stockQty: -1 },
    data: { stockQty: 0 },
  });
  await prisma.setting.create({ data: { key: KEY, value: 'done' } });
  console.log(`fix-once applied: ${res.count} out-of-stock products set stockQty=0`);
}
main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
