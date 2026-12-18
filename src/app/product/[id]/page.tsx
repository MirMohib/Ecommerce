import Link from "next/link";
import { getProductById, getRelatedProducts, products } from "@/data/products";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);
  const product = Number.isFinite(numericId)
    ? getProductById(numericId)
    : undefined;

  if (!product) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          Product Not Found
        </h1>
        <Link href="/" className="btn-primary inline-block">
          Back to Store
        </Link>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}
