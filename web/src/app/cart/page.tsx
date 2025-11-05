'use client';

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

export default function CartPage() {
  const { items, subtotal, itemCount, updateQuantity, removeItem, clearCart, isHydrated } =
    useCart();

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 animate-pulse rounded-full bg-zinc-200" />
        <div className="grid gap-4">
          {[0, 1, 2].map((index) => (
            <div key={index} className="flex gap-4 rounded-3xl border border-zinc-200 p-4">
              <div className="aspect-square h-32 animate-pulse rounded-2xl bg-zinc-200" />
              <div className="flex flex-1 flex-col justify-between gap-3 py-2">
                <div className="h-4 w-3/4 animate-pulse rounded-full bg-zinc-200" />
                <div className="h-4 w-1/2 animate-pulse rounded-full bg-zinc-200" />
                <div className="h-4 w-24 animate-pulse rounded-full bg-zinc-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">
      <div className="space-y-3">
        <span className="inline-flex rounded-full border border-zinc-200 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-500">
          Your Cart
        </span>
        <h1 className="text-3xl font-semibold text-zinc-900">
          {itemCount === 0 ? "Your Atelier cart is empty." : "Refine your edit before checkout."}
        </h1>
        <p className="text-sm text-zinc-600">
          Shipping and taxes calculated at checkout. Crafted in limited runs—items move quickly.
        </p>
      </div>

      {itemCount === 0 ? (
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-dashed border-zinc-300 bg-white p-16 text-center">
          <p className="text-lg font-medium text-zinc-700">
            Curate your wardrobe with essentials engineered for movement.
          </p>
          <Link
            href="/products"
            className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-zinc-700"
          >
            Browse the Collection
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="space-y-4">
            {items.map((item) => {
              const variantKey = `${item.product.slug}-${item.color}-${item.size}`;
              return (
                <div
                  key={variantKey}
                  className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-4 md:flex-row md:p-6"
                >
                  <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl bg-zinc-100 md:w-48">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="192px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-6">
                        <div>
                          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                            {item.product.category}
                          </p>
                          <h2 className="text-lg font-semibold text-zinc-900">
                            {item.product.name}
                          </h2>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.slug, variantKey)}
                          className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400 transition hover:text-zinc-900"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-sm text-zinc-600">{item.product.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
                        <span className="rounded-full border border-zinc-200 px-3 py-1">
                          Color: {item.color}
                        </span>
                        <span className="rounded-full border border-zinc-200 px-3 py-1">
                          Size: {item.size}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center gap-3 rounded-full border border-zinc-300 px-3 py-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.slug, item.quantity - 1, variantKey)
                          }
                          className="h-8 w-8 rounded-full bg-zinc-100 text-lg font-semibold text-zinc-600 transition hover:bg-zinc-900 hover:text-white"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-zinc-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.slug, item.quantity + 1, variantKey)
                          }
                          className="h-8 w-8 rounded-full bg-zinc-100 text-lg font-semibold text-zinc-600 transition hover:bg-zinc-900 hover:text-white"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-lg font-semibold text-zinc-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-soft">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-zinc-900">Order Summary</h2>
              <div className="flex items-center justify-between text-sm text-zinc-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-zinc-600">
                <span>Shipping</span>
                <span className="uppercase tracking-[0.25em]">Calculated</span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-zinc-200 pt-4">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Total
              </span>
              <span className="text-2xl font-semibold text-zinc-900">
                ${(subtotal + 18).toFixed(2)}
              </span>
            </div>
            <button className="w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-zinc-700">
              Proceed to Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full rounded-full border border-zinc-200 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-600 transition hover:border-zinc-900 hover:text-zinc-900"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
