import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartForm from "@/components/product/AddToCartForm";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/products";

type PageParams = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: PageParams): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return {
      title: "Product not found — Atelier Collective",
    };
  }
  return {
    title: `${product.name} — Atelier Collective`,
    description: product.description,
  };
}

export default function ProductPage({ params }: PageParams) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug);

  return (
    <div className="space-y-16 pb-16">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {product.images.map((image) => (
              <div
                key={image}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-100"
              >
                <Image
                  src={image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 95vw"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-10 rounded-3xl bg-white p-8 shadow-soft">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-zinc-500">
              <span>{product.category}</span>
              {product.tag ? (
                <>
                  <span className="h-1 w-1 rounded-full bg-zinc-400" />
                  <span>{product.tag}</span>
                </>
              ) : null}
            </div>
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold text-zinc-900">
                {product.name}
              </h1>
              <p className="text-lg text-zinc-700">{product.description}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-semibold text-zinc-900">
                ${product.price}
              </p>
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <span>★ {product.rating.toFixed(1)}</span>
                <span>·</span>
                <span>{product.reviews} reviews</span>
              </div>
            </div>
          </div>

          <AddToCartForm product={product} />

          <div className="space-y-4 text-sm text-zinc-600">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Material
              </p>
              <p className="mt-2 text-zinc-700">{product.material}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Fit
              </p>
              <p className="mt-2 text-zinc-700">{product.fit}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Highlights
              </p>
              <ul className="mt-2 space-y-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-900" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Care
              </p>
              <ul className="mt-2 space-y-1 text-sm text-zinc-500">
                {product.care.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
              Related Edits
            </p>
            <h2 className="text-xl font-semibold text-zinc-900">
              Styled with complementary silhouettes.
            </h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((item) => (
            <Link
              href={`/products/${item.slug}`}
              key={item.slug}
              className="group rounded-3xl border border-zinc-200 bg-white p-4 transition hover:-translate-y-1 hover:border-zinc-900"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-100">
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-500">{item.category}</p>
                </div>
                <p className="text-sm font-semibold text-zinc-700">
                  ${item.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
