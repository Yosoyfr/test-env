import { ProductCard } from '@/modules/catalog/components/product-card';
import { getProducts } from '@/modules/catalog/lib/products';

export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.25em] text-gray-500">Catálogo</p>
        <h1 className="text-3xl font-semibold">Todos los productos</h1>
        <p className="text-sm text-gray-600">Explora el catálogo base y úsalo como punto de partida.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={{ ...product, category: product.category ?? undefined }} />
        ))}
      </div>
    </div>
  );
}
