import { NextResponse } from 'next/server';
import { getProductBySlug } from '@/modules/catalog/lib/products';

type Params = {
  params: { slug: string };
};

export async function GET(_req: Request, { params }: Params) {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
  }

  return NextResponse.json({ product });
}
