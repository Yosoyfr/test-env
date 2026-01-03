import Link from 'next/link';
import { getCartWithItems } from '@/modules/cart/lib/cart';

export async function Navbar() {
  const cart = await getCartWithItems({ createIfMissing: false });
  const count = cart?.items.reduce((acc, item) => acc + item.quantity, 0) ?? 0;

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-gray-900">
          Mercado Nova
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link className="hover:text-gray-900" href="/products">
            Productos
          </Link>
          <Link className="hover:text-gray-900" href="/cart">
            Carrito
            {count > 0 ? (
              <span className="ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-gray-900 px-2 text-xs font-semibold text-white">
                {count}
              </span>
            ) : null}
          </Link>
        </nav>
      </div>
    </header>
  );
}
