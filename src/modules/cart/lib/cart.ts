import { prisma } from '@/modules/shared/lib/prisma';
import { cookies } from 'next/headers';
import { randomUUID } from 'crypto';
import { seedCatalog } from '@/modules/catalog/lib/seed-data';
import { Prisma } from '@prisma/client';

const CART_COOKIE = 'ecommerce_cart_token';

type MutableCookieStore = Awaited<ReturnType<typeof cookies>> & {
  set?: (
    name: string,
    value: string,
    options?: { path?: string; httpOnly?: boolean; sameSite?: 'lax' | 'strict' | 'none'; maxAge?: number },
  ) => void;
};

const cartInclude = {
  items: {
    include: {
      product: true,
      productVariant: true,
    },
    orderBy: { createdAt: 'asc' as const },
  },
};

export type CartWithItems = Prisma.CartGetPayload<{ include: typeof cartInclude }>;

async function getCartToken(createIfMissing: boolean) {
  const store = (await cookies()) as unknown as MutableCookieStore;
  const token = typeof store.get === 'function' ? store.get(CART_COOKIE)?.value : null;

  if (token) return token;
  if (!createIfMissing) {
    return null;
  }

  const nextToken = randomUUID();
  if (typeof store.set === 'function') {
    store.set(CART_COOKIE, nextToken, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return nextToken;
}

export async function getOrCreateCart(options: { createIfMissing?: boolean } = {}) {
  const { createIfMissing = true } = options;
  const token = await getCartToken(createIfMissing);
  if (!token) return null;

  const existing = await prisma.cart.findUnique({ where: { token }, include: cartInclude });
  if (existing) return existing;
  if (!createIfMissing) return null;

  return prisma.cart.create({
    data: { token },
    include: cartInclude,
  });
}

export async function getCartWithItems(options: { createIfMissing?: boolean } = {}) {
  return getOrCreateCart(options);
}

export async function addItemToCart(params: { productId: string; variantId?: string; quantity?: number }) {
  const quantity = Math.max(1, params.quantity ?? 1);
  await seedCatalog();

  const cart = await getOrCreateCart();
  const product = await prisma.product.findUnique({
    where: { id: params.productId },
    include: { variants: true },
  });

  if (!product) {
    throw new Error('Product not found');
  }

  let priceCents = product.priceCents;
  let variantId: string | undefined;

  if (params.variantId) {
    const variant = await prisma.productVariant.findUnique({ where: { id: params.variantId } });
    if (!variant || variant.productId !== product.id) {
      throw new Error('Variant not found for product');
    }
    priceCents = variant.priceCents;
    variantId = variant.id;
  }

  if (!cart) {
    throw new Error('No se pudo crear el carrito');
  }

  const where: Prisma.CartItemWhereInput = { cartId: cart.id };
  if (variantId) {
    where.productVariantId = variantId;
  } else {
    where.productId = product.id;
  }

  const existingItem = await prisma.cartItem.findFirst({ where });

  if (existingItem) {
    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity, priceCents },
    });
  } else {
    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: product.id,
        productVariantId: variantId,
        quantity,
        priceCents,
      },
    });
  }

  return getOrCreateCart();
}

export async function updateCartItemQuantity(itemId: string, quantity: number) {
  const nextQuantity = Math.max(0, quantity);
  if (nextQuantity === 0) {
    await prisma.cartItem.delete({ where: { id: itemId } });
    return getOrCreateCart();
  }

  await prisma.cartItem.update({
    where: { id: itemId },
    data: { quantity: nextQuantity },
  });

  return getOrCreateCart();
}

export async function removeCartItem(itemId: string) {
  await prisma.cartItem.delete({ where: { id: itemId } });
  return getOrCreateCart();
}
