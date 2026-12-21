import { PrismaClient } from '@prisma/client';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const prisma = new PrismaClient();
const here = path.dirname(fileURLToPath(import.meta.url));
const seed = JSON.parse(readFileSync(path.join(here, '../lib/seed-data.json'), 'utf8'));

async function main() {
  const existing = await prisma.product.count();
  if (existing > 0 && !process.env.FORCE_SEED) {
    console.log(`Seed skipped: ${existing} products already in DB (set FORCE_SEED=1 to overwrite).`);
    return;
  }
  const catIds = {};
  for (const c of seed.categories) {
    const row = await prisma.category.upsert({
      where: { slug: c.slug },
      create: c,
      update: { name: c.name, sortOrder: c.sortOrder },
    });
    catIds[c.name] = row.id;
  }
  for (const p of seed.products) {
    const { category, ...rest } = p;
    const data = { ...rest, categoryId: catIds[category] ?? null };
    await prisma.product.upsert({
      where: { slug: p.slug },
      create: data,
      update: data,
    });
  }
  console.log(`Seed done: ${seed.categories.length} categories, ${seed.products.length} products (with prices).`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
