import Image from 'next/image';
import { notFound } from 'next/navigation';
import { addToCartAction } from '@/modules/cart/actions';
import { getProductBySlug } from '@/modules/catalog/lib/products';
import { Button } from '@/modules/shared/components/ui/button';
import { Input } from '@/modules/shared/components/ui/input';
import { formatPrice } from '@/modules/shared/lib/format';

type RouteParams = { slug: string };
type Props = { params: RouteParams | Promise<RouteParams> };

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await Promise.resolve(params);
  const slug = resolvedParams?.slug;
  if (!slug) {
    notFound();
  }

  const product = await getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const defaultVariant = product.variants[0];

  return (
    <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="relative aspect-[4/3]">
          <Image
            src={product.imageUrl || '/placeholder.png'}
            alt={product.name}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.25em] text-gray-500">Producto</p>
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="text-sm text-gray-600">{product.description}</p>
        </div>

        <div className="flex items-baseline gap-3 text-3xl font-semibold">
          <span>{formatPrice(product.priceCents)}</span>
          {product.variants.length > 0 ? <span className="text-sm text-gray-500">Precio base</span> : null}
        </div>

        <form action={addToCartAction} className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <input type="hidden" name="productId" value={product.id} />

          {product.variants.length > 0 ? (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700" htmlFor="variant">
                Variante
              </label>
              <select
                id="variant"
                name="variantId"
                defaultValue={defaultVariant?.id}
                className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-900 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                {product.variants.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {variant.name} - {formatPrice(variant.priceCents)}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700" htmlFor="quantity">
              Cantidad
            </label>
            <Input id="quantity" name="quantity" type="number" min={1} defaultValue={1} />
          </div>

          <div className="flex gap-3">
            <Button type="submit" className="w-full">
              Agregar al carrito
            </Button>
            <Button type="button" variant="secondary" className="w-full" asChild>
              <a href="/cart">Ver carrito</a>
            </Button>
          </div>
        </form>

        <div className="space-y-2 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Detalles</p>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>Inventario: {product.inventory?.quantity ?? 0} unidades</li>
            {product.category ? <li>Categoria: {product.category.name}</li> : null}
            <li>Slug: {product.slug}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
