'use client';

import Image from 'next/image';
import { useState, useTransition } from 'react';
import type { CartWithItems } from '../lib/cart';
import { updateCartItemAction, removeCartItemAction } from '../actions';
import { Button } from '@/modules/shared/components/ui/button';
import { Input } from '@/modules/shared/components/ui/input';
import { formatPrice } from '@/modules/shared/lib/format';

type Props = {
  item: CartWithItems['items'][number];
};

export function CartItemRow({ item }: Props) {
  const [quantity, setQuantity] = useState(() => item.quantity);
  const [isPending, startTransition] = useTransition();

  const submitQuantity = (nextQty: number) => {
    const safeQty = Math.max(1, nextQty);
    setQuantity(safeQty);
    startTransition(async () => {
      const formData = new FormData();
      formData.set('itemId', item.id);
      formData.set('quantity', String(safeQty));
      await updateCartItemAction(formData);
    });
  };

  const handleRemove = () => {
    startTransition(async () => {
      const formData = new FormData();
      formData.set('itemId', item.id);
      await removeCartItemAction(formData);
    });
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
        <Image
          src={item.product?.imageUrl || '/placeholder.png'}
          alt={item.product?.name || 'Producto'}
          fill
          sizes="200px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Producto</p>
        <h2 className="text-lg font-semibold">{item.product?.name ?? 'Producto eliminado'}</h2>
        {item.productVariant ? <p className="text-sm text-gray-500">Variante: {item.productVariant.name}</p> : null}
      </div>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:items-end">
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Total</p>
          <p className="text-lg font-semibold">{formatPrice(item.priceCents * quantity)}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-md border border-gray-200 bg-white px-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 text-lg"
              disabled={isPending}
              onClick={() => submitQuantity(quantity - 1)}
            >
              -
            </Button>
            <Input
              value={quantity}
              onChange={(e) => submitQuantity(Number(e.target.value || 0))}
              type="number"
              min={1}
              className="h-9 w-16 border-0 text-center focus-visible:outline-none focus-visible:ring-0"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 text-lg"
              disabled={isPending}
              onClick={() => submitQuantity(quantity + 1)}
            >
              +
            </Button>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-9 w-9 p-0 text-gray-500 hover:text-gray-900"
            aria-label="Quitar del carrito"
            disabled={isPending}
            onClick={handleRemove}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 5h5m-9 2h13m-1.5 0-.7 11.2a1.5 1.5 0 0 1-1.5 1.3h-6.6a1.5 1.5 0 0 1-1.5-1.3L5 7" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 11.5v5m4-5v5" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
}
