import Link from 'next/link';
import { getCartWithItems } from '@/modules/cart/lib/cart';
import { Button } from '@/modules/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/modules/shared/components/ui/card';
import { formatPrice } from '@/modules/shared/lib/format';
import { CartItemRow } from '@/modules/cart/components/cart-item-row';

export const dynamic = 'force-dynamic';

export default async function CartPage() {
  const cart = await getCartWithItems({ createIfMissing: false });
  const total = cart?.items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0) ?? 0;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-semibold">Tu carrito está vacío</h1>
        <p className="text-sm text-gray-600">Agrega productos para continuar con el checkout.</p>
        <div className="flex justify-center">
          <Button asChild>
            <Link href="/products">Explorar productos</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="text-sm uppercase tracking-[0.25em] text-gray-500">Carrito</p>
          <h1 className="text-3xl font-semibold">Tus productos</h1>
        </div>
        {cart.items.map((item) => (
          <Card key={`${item.id}-${item.quantity}`}>
            <CartItemRow item={item} />
          </Card>
        ))}
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Resumen</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Productos</span>
              <span>{cart.items.length}</span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Button className="w-full" asChild>
              <Link href="/checkout">Continuar al checkout</Link>
            </Button>
          </CardContent>
        </Card>
        <div className="mt-4 text-sm text-gray-500">
          El carrito persiste con cookies y Prisma. Puedes seguir añadiendo productos desde el catálogo.
        </div>
      </div>
    </div>
  );
}
