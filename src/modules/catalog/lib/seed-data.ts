import { prisma } from '@/modules/shared/lib/prisma';

type SeedProduct = {
  name: string;
  slug: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  category: string;
  variants?: Array<{
    name: string;
    priceCents: number;
    stock: number;
    sku?: string;
  }>;
};

const SEED_PRODUCTS: SeedProduct[] = [
  {
    name: 'Aurora Leather Backpack',
    slug: 'aurora-leather-backpack',
    description: 'Handcrafted full-grain leather backpack with padded laptop sleeve.',
    priceCents: 18900,
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80',
    category: 'Bags',
    variants: [
      { name: 'Chestnut', priceCents: 18900, stock: 12, sku: 'ALB-CH' },
      { name: 'Onyx', priceCents: 18900, stock: 8, sku: 'ALB-OX' },
    ],
  },
  {
    name: 'Sierra Running Shoes',
    slug: 'sierra-running-shoes',
    description: 'Lightweight daily trainers with responsive cushioning for long miles.',
    priceCents: 12900,
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80',
    category: 'Footwear',
    variants: [
      { name: 'Slate / 9', priceCents: 12900, stock: 6, sku: 'SRS-SL-9' },
      { name: 'Slate / 10', priceCents: 12900, stock: 10, sku: 'SRS-SL-10' },
    ],
  },
  {
    name: 'Crescent Smartwatch',
    slug: 'crescent-smartwatch',
    description: 'AMOLED display, 7-day battery life, and health tracking suite.',
    priceCents: 21900,
    imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=80',
    category: 'Wearables',
  },
  {
    name: 'Nordic Wool Throw',
    slug: 'nordic-wool-throw',
    description: 'Ethically sourced merino wool blanket with minimal pattern.',
    priceCents: 9800,
    imageUrl: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
    category: 'Home',
  },
  {
    name: 'Solstice Ceramic Mug Set',
    slug: 'solstice-ceramic-mug-set',
    description: 'Set of four hand-glazed ceramic mugs with stackable design.',
    priceCents: 4800,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    category: 'Kitchen',
  },
];

export async function seedCatalog() {
  const existing = await prisma.product.count();
  if (existing > 0) return;

  const categoryIds = new Map<string, string>();

  for (const item of SEED_PRODUCTS) {
    let categoryId = categoryIds.get(item.category);
    if (!categoryId) {
      const category = await prisma.category.create({
        data: { name: item.category, slug: item.category.toLowerCase().replace(/\s+/g, '-') },
      });
      categoryId = category.id;
      categoryIds.set(item.category, categoryId);
    }

    await prisma.product.create({
      data: {
        name: item.name,
        slug: item.slug,
        description: item.description,
        priceCents: item.priceCents,
        imageUrl: item.imageUrl,
        categoryId,
        inventory: { create: { quantity: item.variants?.reduce((acc, v) => acc + v.stock, 0) ?? 24 } },
        variants: item.variants
          ? {
              create: item.variants.map((variant) => ({
                name: variant.name,
                priceCents: variant.priceCents,
                sku: variant.sku,
                stock: variant.stock,
              })),
            }
          : undefined,
      },
    });
  }
}
