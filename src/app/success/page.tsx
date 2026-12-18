"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id") || searchParams.get("session_id");
  const total = searchParams.get("total");

  if (!orderId) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          Order Not Found
        </h1>
        <Link href="/" className="btn-primary inline-block">
          Back to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <div className="max-w-md rounded-lg bg-white p-8 shadow-md">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <svg
            className="h-8 w-8"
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
        </div>
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Order Confirmed!
        </h1>
        <p className="mb-4 text-gray-600">
          Thank you for shopping with Shameer Trading Services. Your order has
          been placed.
        </p>
        <div className="mb-6 rounded-lg bg-gray-50 p-4 text-left text-sm text-gray-700">
          <div className="flex justify-between">
            <span>Order ID:</span>
            <span className="font-semibold text-gray-900">{orderId}</span>
          </div>
          {total && (
            <div className="mt-2 flex justify-between">
              <span>Total:</span>
              <span className="font-semibold text-gray-900">${total}</span>
            </div>
          )}
        </div>
        <Link href="/" className="btn-primary inline-block w-full py-3">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center py-24 text-gray-500">
          Loading order details...
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
