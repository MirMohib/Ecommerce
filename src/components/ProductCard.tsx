"use client";

import Link from "next/link";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductImage from "@/components/ProductImage";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="product-card group relative pb-20">
      <Link href={`/product/${product.id}`}>
        <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gray-200">
          <ProductImage
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute right-2 top-2 rounded-full bg-green-500 px-2 py-1 text-xs font-medium text-white">
            {product.stock} in stock
          </span>
        </div>
      </Link>

      <div className="p-4">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-sm font-medium text-blue-600">
            {product.category}
          </span>
          <div className="flex items-center">
            <span className="text-yellow-400">★</span>
            <span className="ml-1 text-sm text-gray-600">{product.rating}</span>
            <span className="ml-1 text-xs text-gray-400">
              ({product.reviews.length})
            </span>
          </div>
        </div>

        <Link href={`/product/${product.id}`}>
          <h3 className="mb-2 cursor-pointer text-lg font-semibold text-gray-900 transition-colors group-hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        <p className="mb-3 line-clamp-2 text-sm text-gray-600">
          {product.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1">
          {product.features.slice(0, 2).map((feature) => (
            <span
              key={feature}
              className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600"
            >
              {feature}
            </span>
          ))}
          {product.features.length > 2 && (
            <span className="px-1 py-1 text-xs text-gray-400">
              +{product.features.length - 2} more
            </span>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-white/90 px-4 pb-4">
        <span className="text-2xl font-bold text-gray-900">
          ${product.price}
        </span>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="btn-primary text-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
