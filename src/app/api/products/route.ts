import { NextResponse } from 'next/server';
import { getProducts } from '@/modules/catalog/lib/products';

export async function GET() {
  const products = await getProducts();
  return NextResponse.json({ products });
}
