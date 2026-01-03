import Link from 'next/link';
import { ProductCard } from '@/modules/catalog/components/product-card';
import { getProducts } from '@/modules/catalog/lib/products';
import { Button } from '@/modules/shared/components/ui/button';

export default async function Home() {
  const products = await getProducts();
  const featured = products.slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 px-8 py-12 text-white shadow-xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-300">Nueva colección</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Todo lo que necesitas para lanzar tu tienda online.
            </h1>
            <p className="text-lg text-gray-200">
              Catálogo listo, carrito persistente y un stack moderno. Empieza a iterar rápido sobre una base sólida.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/products">Ver catálogo</Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/cart">Ir al carrito</Link>
              </Button>
            </div>
          </div>
          <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-4 md:mt-0">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-gray-300">Productos activos</p>
              <p className="mt-2 text-3xl font-semibold">{products.length}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-gray-300">Checkout listo</p>
              <p className="mt-2 text-3xl font-semibold">App Router</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-gray-300">Stack</p>
              <p className="mt-2 text-3xl font-semibold">Next.js 16</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-gray-300">Persistencia</p>
              <p className="mt-2 text-3xl font-semibold">Prisma + SQLite</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-gray-500">Destacados</p>
            <h2 className="text-2xl font-semibold">Listo para vender</h2>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/products">Ver todo</Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={{ ...product, category: product.category ?? undefined }} />
          ))}
        </div>
      </section>
    </div>
  );
}
