import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const KEY = 'fix-order-amounts-2026-12-22';
async function main() {
  const done = await prisma.setting.findUnique({ where: { key: KEY } });
  if (done) { console.log('fix-once already applied'); return; }
  const orders = await prisma.order.findMany({
    where: { amount: 0, productId: { not: null } },
    include: { product: { select: { price: true } } },
  });
  let updated = 0;
  for (const o of orders) {
    if (o.product && o.product.price) {
      await prisma.order.update({ where: { id: o.id }, data: { amount: o.product.price * o.quantity } });
      updated += 1;
    }
  }
  await prisma.setting.create({ data: { key: KEY, value: 'done' } });
  console.log(`fix-once applied: backfilled amount on ${updated} orders`);
}
main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
