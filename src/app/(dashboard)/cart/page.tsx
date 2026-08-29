"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { dashboardApi } from "@/lib/dashboard";
import { Cart, CartItem } from "@/types/dashboard";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCart() {
      try {
        const response = await dashboardApi.cart.get();
        if (response.success && response.data) {
          setCart(response.data);
        } else {
          setError(response.message || "Failed to fetch cart");
        }
      } catch {
        setError("Failed to load cart");
      } finally {
        setIsLoading(false);
      }
    }
    fetchCart();
  }, []);

  const handleUpdateQuantity = async (variantId: string, quantity: number) => {
    setUpdating(variantId);
    try {
      const response = await dashboardApi.cart.updateItem(variantId, quantity);
      if (response.success && response.data) {
        setCart(response.data);
      } else {
        setError(response.message || "Failed to update cart");
      }
    } catch {
      setError("Failed to update cart");
    } finally {
      setUpdating(null);
    }
  };

  const handleRemoveItem = async (variantId: string) => {
    await handleUpdateQuantity(variantId, 0);
  };

  const handleClearCart = async () => {
    if (!confirm("Are you sure you want to clear your cart?")) return;
    try {
      const response = await dashboardApi.cart.clear();
      if (response.success) {
        setCart({ ...cart!, items: [], total_items: 0, subtotal: "0" });
      } else {
        setError(response.message || "Failed to clear cart");
      }
    } catch {
      setError("Failed to clear cart");
    }
  };

  const formatPrice = (price: string) => `₹${Number(price).toLocaleString("en-IN")}`;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Shopping Cart</h1>
          <p className="mt-1 text-sm text-zinc-500">Loading your cart...</p>
        </div>
        <div className="rounded-xl bg-white border border-zinc-200 p-4 animate-pulse space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="h-24 w-24 bg-zinc-100 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 bg-zinc-100 rounded" />
                <div className="h-4 w-1/2 bg-zinc-100 rounded" />
                <div className="h-5 w-1/4 bg-zinc-100 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Shopping Cart</h1>
        </div>
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 text-sm">
          {error}
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Shopping Cart</h1>
          <p className="mt-1 text-sm text-zinc-500">Your cart is empty.</p>
        </div>
        <div className="rounded-xl bg-white border border-zinc-200 p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-zinc-900">Your cart is empty</h3>
          <p className="mt-2 text-sm text-zinc-500">Looks like you haven&apos;t added any products yet.</p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Shopping Cart</h1>
          <p className="mt-1 text-sm text-zinc-500">{cart.total_items} item{cart.total_items !== 1 ? "s" : ""} in your cart</p>
        </div>
        {cart.items.length > 0 && (
          <button
            onClick={handleClearCart}
            className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100"
          >
            Clear Cart
          </button>
        )}
      </div>

      <div className="rounded-xl bg-white border border-zinc-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Product</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Variant</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">Price</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-zinc-500 uppercase tracking-wider">Quantity</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">Total</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {cart.items.map((item: CartItem) => (
                <tr key={item.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-16 w-16 rounded-lg bg-zinc-50 overflow-hidden relative">
                        {item.variant.product?.images?.[0]?.image_url ? (
                          <Image
                            src={item.variant.product.images[0].image_url}
                            alt={item.variant.product.name}
                            width={64}
                            height={64}
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-zinc-300">
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div>
                        <Link href={`/products/${item.variant.product?.slug}`} className="font-medium text-zinc-900 hover:text-amber-600">
                          {item.variant.product?.name}
                        </Link>
                        <p className="text-sm text-zinc-500">SKU: {item.variant.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm text-zinc-600">
                      {item.variant.name}
                      {item.variant.attributes && Object.keys(item.variant.attributes).length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {Object.entries(item.variant.attributes).map(([key, value]) => (
                            <span key={key} className="px-1.5 py-0.5 text-xs bg-zinc-100 text-zinc-600 rounded">
                              {key}: {value}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right font-medium text-zinc-900">
                    {formatPrice(item.variant.price)}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.variant_id, item.quantity - 1)}
                        disabled={updating === item.variant_id || item.quantity <= 1}
                        className="h-8 w-8 flex items-center justify-center rounded-lg border border-zinc-300 text-zinc-600 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="w-10 text-center font-medium text-zinc-900">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.variant_id, item.quantity + 1)}
                        disabled={updating === item.variant_id || item.quantity >= item.variant.stock_quantity}
                        className="h-8 w-8 flex items-center justify-center rounded-lg border border-zinc-300 text-zinc-600 hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                    {item.quantity >= item.variant.stock_quantity && (
                      <p className="mt-1 text-xs text-amber-600">Max stock reached</p>
                    )}
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-zinc-900">
                    {formatPrice(item.total_price)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => handleRemoveItem(item.variant_id)}
                      disabled={updating === item.variant_id}
                      className="text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-zinc-200 p-4">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-600">Subtotal</span>
            <span className="font-medium text-zinc-900">{formatPrice(cart.subtotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-zinc-600">Estimated Tax</span>
            <span className="font-medium text-zinc-900">{formatPrice((Number(cart.subtotal) * 0.18).toFixed(2))}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-zinc-600">Shipping</span>
            <span className="font-medium text-zinc-900">Calculated at checkout</span>
          </div>
          <div className="mt-4 border-t border-zinc-200 pt-4 flex justify-between text-lg font-semibold">
            <span className="text-zinc-900">Estimated Total</span>
            <span className="text-zinc-900">{formatPrice((Number(cart.subtotal) * 1.18).toFixed(2))}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link
          href="/products"
          className="px-6 py-2.5 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50"
        >
          Continue Shopping
        </Link>
        <Link
          href="/checkout"
          className="px-6 py-2.5 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}