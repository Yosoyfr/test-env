'use server';

import { revalidatePath } from 'next/cache';
import { addItemToCart, removeCartItem, updateCartItemQuantity } from './lib/cart';

export async function addToCartAction(formData: FormData) {
  const productId = String(formData.get('productId') ?? '');
  const variantId = formData.get('variantId')?.toString();
  const quantity = Number(formData.get('quantity') ?? 1);

  await addItemToCart({ productId, variantId, quantity });
  revalidatePath('/');
  revalidatePath('/products');
  revalidatePath('/cart');
}

export async function updateCartItemAction(formData: FormData) {
  const itemId = String(formData.get('itemId') ?? '');
  const quantity = Number(formData.get('quantity') ?? 1);

  await updateCartItemQuantity(itemId, quantity);
  revalidatePath('/cart');
}

export async function removeCartItemAction(formData: FormData) {
  const itemId = String(formData.get('itemId') ?? '');
  await removeCartItem(itemId);
  revalidatePath('/cart');
}
