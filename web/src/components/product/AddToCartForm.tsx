'use client';

import { useState } from "react";
import { useCart } from "../cart/CartProvider";
import type { Product } from "@/lib/products";

type AddToCartFormProps = {
  product: Product;
};

export default function AddToCartForm({ product }: AddToCartFormProps) {
  const { addItem } = useCart();
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [status, setStatus] = useState<"idle" | "added">("idle");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addItem({
      productSlug: product.slug,
      quantity: 1,
      color,
      size,
    });
    setStatus("added");
    setTimeout(() => setStatus("idle"), 2200);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          Color
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {product.colors.map((option) => (
            <button
              type="button"
              key={option}
              onClick={() => setColor(option)}
              className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                color === option
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 text-zinc-600 hover:border-zinc-900 hover:text-zinc-900"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          Size
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {product.sizes.map((option) => (
            <button
              type="button"
              key={option}
              onClick={() => setSize(option)}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                size === option
                  ? "border-zinc-900 bg-white text-zinc-900 shadow"
                  : "border-zinc-200 text-zinc-600 hover:border-zinc-900 hover:text-zinc-900"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-zinc-900 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-zinc-700"
      >
        Add to Cart
      </button>

      <div
        role="status"
        aria-live="polite"
        className={`text-center text-sm font-medium transition ${
          status === "added" ? "text-zinc-900" : "text-transparent"
        }`}
      >
        Added to cart — continue exploring.
      </div>
    </form>
  );
}
