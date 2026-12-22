import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1).max(200),
  slug: z.string().min(1).max(120).regex(/^[a-z0-9-]+$/),
  categoryId: z.number().int().nullable().optional(),
  mukhi: z.string().max(30).default(''),
  origin: z.string().max(60).default(''),
  size: z.string().max(60).default(''),
  price: z.number().int().min(0).nullable().optional(),
  comparePrice: z.number().int().min(0).nullable().optional(),
  // -1 = quantity not set (no limit), 0 = out of stock, >0 = pieces left
  stockQty: z.number().int().min(-1).max(100000).default(-1),
  featured: z.boolean().default(false),
  imageUrl: z.string().max(1000).default(''),
  description: z.string().max(5000).default(''),
  benefits: z.string().max(10000).default(''),
  whoCanUse: z.string().max(10000).default(''),
  wearingRules: z.string().max(10000).default(''),
  deity: z.string().max(120).default(''),
  graha: z.string().max(120).default(''),
  mantra: z.string().max(200).default(''),
  sortOrder: z.number().int().default(0),
  active: z.boolean().default(true),
}).transform((d) => ({ ...d, stock: d.stockQty !== 0 }));

export const categorySchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/),
  sortOrder: z.number().int().default(0),
});

export const orderSchema = z.object({
  customerName: z.string().min(1).max(120),
  phone: z.string().min(6).max(30),
  address: z.string().min(3).max(500),
  productId: z.number().int().nullable().optional(),
  productName: z.string().max(200).default(''),
  quantity: z.number().int().min(1).max(100).default(1),
  note: z.string().max(500).default(''),
});

export const orderStatusSchema = z.object({
  status: z.enum(['new', 'confirmed', 'delivered', 'cancelled']).optional(),
  amount: z.number().int().min(0).max(10000000).optional(),
  deliveryCharge: z.number().int().min(0).max(100000).optional(),
}).refine((d) => d.status !== undefined || d.amount !== undefined || d.deliveryCharge !== undefined, {
  message: 'Nothing to update',
});

export const settingsSchema = z
  .record(z.string().max(60), z.string().max(2000))
  .refine(
    (s) => !s.metaPixelId || /^\d{5,20}$/.test(s.metaPixelId.trim()),
    { message: 'Meta Pixel ID must be numeric' }
  );

export const loginSchema = z.object({ password: z.string().min(1).max(200) });
