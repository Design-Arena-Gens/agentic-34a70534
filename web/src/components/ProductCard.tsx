import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col gap-4 overflow-hidden rounded-3xl border border-transparent bg-white p-4 shadow transition hover:-translate-y-1 hover:border-zinc-200 hover:shadow-soft"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-100">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
        />
        {product.tag ? (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-900">
            {product.tag}
          </span>
        ) : null}
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-zinc-900">
            {product.name}
          </h3>
          <span className="text-sm font-semibold text-zinc-700">
            ${product.price}
          </span>
        </div>
        <p className="text-sm text-zinc-600">{product.description}</p>
        <div className="flex items-center gap-2 pt-2 text-xs text-zinc-500">
          <span>★ {product.rating.toFixed(1)}</span>
          <span>·</span>
          <span>{product.reviews} reviews</span>
        </div>
      </div>
    </Link>
  );
}
