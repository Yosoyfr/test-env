import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@prisma/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/modules/shared/components/ui/card';
import { Badge } from '@/modules/shared/components/ui/badge';
import { Button } from '@/modules/shared/components/ui/button';
import { formatPrice } from '@/modules/shared/lib/format';

type Props = {
  product: Product & { category?: { name: string } | null };
};

export function ProductCard({ product }: Props) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={product.imageUrl || '/placeholder.png'}
            alt={product.name}
            fill
            sizes="100vw"
            className="object-cover transition duration-500 hover:scale-105"
            priority={false}
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">{product.name}</CardTitle>
            <p className="mt-1 text-sm text-gray-500 line-clamp-2">{product.description}</p>
          </div>
          {product.category ? <Badge>{product.category.name}</Badge> : null}
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-semibold text-gray-900">{formatPrice(product.priceCents)}</span>
          <Button asChild>
            <Link href={`/products/${product.slug}`}>Ver detalle</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
