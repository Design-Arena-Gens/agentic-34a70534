'use client';

import { useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

const priceRanges = [
  { label: "All", value: "all" },
  { label: "Under $150", value: "under-150" },
  { label: "$150 — $250", value: "150-250" },
  { label: "$250+", value: "250-plus" },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]["value"]>("all");
  const [selectedPrice, setSelectedPrice] = useState<(typeof priceRanges)[number]["value"]>("all");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category === selectedCategory);
    }

    if (selectedPrice !== "all") {
      filtered = filtered.filter((product) => {
        if (selectedPrice === "under-150") return product.price < 150;
        if (selectedPrice === "150-250") return product.price >= 150 && product.price <= 250;
        return product.price > 250;
      });
    }

    if (sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [selectedCategory, selectedPrice, sort]);

  const handleCategoryChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedCategory(event.target.value as typeof selectedCategory);
  };

  const handlePriceChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedPrice(event.target.value as typeof selectedPrice);
  };

  return (
    <div className="space-y-12 pb-10">
      <div className="space-y-6 text-center md:text-left">
        <span className="inline-flex rounded-full border border-zinc-200 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-500">
          The Collection
        </span>
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="max-w-xl space-y-3">
            <h1 className="text-3xl font-semibold text-zinc-900">
              Seasonless staples for every considered wardrobe.
            </h1>
            <p className="text-base text-zinc-600">
              Discover silhouettes sculpted for movement, engineered with regenerative materials, and produced in micro-batches.
            </p>
          </div>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as typeof sort)}
            className="h-11 rounded-full border border-zinc-300 px-4 text-sm font-medium text-zinc-700 transition focus:border-zinc-900 focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Sort: Price (Low → High)</option>
            <option value="price-desc">Sort: Price (High → Low)</option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 rounded-3xl bg-white p-6 shadow-soft md:grid-cols-[240px_1fr] md:p-10">
        <aside className="space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
              Category
            </p>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              {categories.map((category) => (
                <label
                  key={category.value}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 transition ${
                    selectedCategory === category.value
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 hover:border-zinc-900 hover:text-zinc-900"
                  }`}
                >
                  <span>{category.label}</span>
                  <input
                    className="hidden"
                    type="radio"
                    name="category"
                    value={category.value}
                    checked={selectedCategory === category.value}
                    onChange={handleCategoryChange}
                  />
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
              Price
            </p>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              {priceRanges.map((range) => (
                <label
                  key={range.value}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 transition ${
                    selectedPrice === range.value
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 hover:border-zinc-900 hover:text-zinc-900"
                  }`}
                >
                  <span>{range.label}</span>
                  <input
                    className="hidden"
                    type="radio"
                    name="price"
                    value={range.value}
                    checked={selectedPrice === range.value}
                    onChange={handlePriceChange}
                  />
                </label>
              ))}
            </div>
          </div>
        </aside>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-zinc-200 p-10 text-center text-sm text-zinc-500">
              No garments match the current filters. Reset your selections to explore the full range.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
