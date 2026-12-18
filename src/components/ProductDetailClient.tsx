"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <span>/</span>
            <Link href="/#products" className="hover:text-blue-600">
              {product.category}
            </Link>
            <span>/</span>
            <span className="truncate font-medium text-gray-900">
              {product.name}
            </span>
          </nav>

          {/* Main Product Card */}
          <div className="overflow-hidden rounded-lg bg-white shadow-md">
            <div className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-2">
              <div className="relative flex h-96 items-center justify-center overflow-hidden rounded-lg bg-gray-200">
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain p-4"
                />
                <span className="absolute right-3 top-3 rounded-full bg-green-500 px-3 py-1 text-sm font-medium text-white">
                  {product.stock} in stock
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <span className="font-medium text-blue-600">
                    {product.category}
                  </span>
                  <h1 className="mt-2 text-3xl font-bold text-gray-900">
                    {product.name}
                  </h1>
                  <div className="mt-2 flex items-center">
                    <span className="text-xl text-yellow-400">★</span>
                    <span className="ml-2 text-gray-600">
                      {product.rating} ({product.reviews.length} reviews)
                    </span>
                  </div>
                  <p className="mt-4 text-4xl font-bold text-gray-900">
                    ${product.price}
                  </p>
                </div>

                <p className="leading-relaxed text-gray-600">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">
                      Materials:
                    </h3>
                    <ul className="list-inside list-disc text-gray-600">
                      {product.materials.map((material) => (
                        <li key={material}>{material}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">
                      Dimensions:
                    </h3>
                    <p className="text-gray-600">{product.dimensions}</p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-gray-900">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center text-gray-900"
                      >
                        <svg
                          className="mr-2 h-5 w-5 flex-shrink-0 text-green-500"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <span className="font-medium text-gray-900">Quantity:</span>
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium text-gray-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity((q) => Math.min(product.stock, q + 1))
                        }
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product, quantity)}
                    className="btn-primary w-full py-4 text-lg"
                  >
                    Add to Cart - ${(product.price * quantity).toFixed(2)}
                  </button>
                  <p className="text-center text-sm text-gray-500">
                    Free shipping on orders over $50
                  </p>
                </div>

                <div className="space-y-2 border-t pt-6 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>SKU</span>
                    <span className="font-medium text-gray-900">
                      {product.sku}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Availability</span>
                    <span className="font-medium text-green-600">In Stock</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-medium text-gray-900">
                      1-2 business days
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-12">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              You might also like
            </h2>
            {relatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No related products found.</p>
            )}
          </section>

          {/* Customer Reviews */}
          <section className="mx-auto mt-12 max-w-2xl">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Customer Reviews
            </h2>
            <div className="space-y-4">
              {product.reviews.map((review, index) => (
                <div
                  key={`${review.author}-${index}`}
                  className="rounded-lg bg-gray-50 p-4 shadow-sm"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-gray-900">
                        {review.author}
                      </span>
                      <span className="ml-2 text-yellow-400">
                        {"★".repeat(review.rating)}
                        {"☆".repeat(5 - review.rating)}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
