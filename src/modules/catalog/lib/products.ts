import { prisma } from '@/modules/shared/lib/prisma';
import { seedCatalog } from './seed-data';

export async function getProducts() {
  await seedCatalog();
  return prisma.product.findMany({
    include: {
      variants: true,
      inventory: true,
      category: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getProductBySlug(slug: string) {
  await seedCatalog();
  if (!slug) return null;
  return prisma.product.findUnique({
    where: { slug },
    include: {
      variants: true,
      inventory: true,
      category: true,
    },
  });
}
