import { NextResponse } from 'next/server';
import { addItemToCart, getCartWithItems, removeCartItem, updateCartItemQuantity } from '@/modules/cart/lib/cart';

export async function GET() {
  const cart = await getCartWithItems();
  return NextResponse.json({ cart });
}

export async function POST(req: Request) {
  const { productId, variantId, quantity } = await req.json();

  if (!productId) {
    return NextResponse.json({ error: 'productId es requerido' }, { status: 400 });
  }

  try {
    const cart = await addItemToCart({ productId, variantId, quantity });
    return NextResponse.json({ cart }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const { itemId, quantity } = await req.json();
  if (!itemId) {
    return NextResponse.json({ error: 'itemId es requerido' }, { status: 400 });
  }

  const cart = await updateCartItemQuantity(itemId, Number(quantity ?? 1));
  return NextResponse.json({ cart });
}

export async function DELETE(req: Request) {
  const { itemId } = await req.json();
  if (!itemId) {
    return NextResponse.json({ error: 'itemId es requerido' }, { status: 400 });
  }

  const cart = await removeCartItem(itemId);
  return NextResponse.json({ cart });
}
