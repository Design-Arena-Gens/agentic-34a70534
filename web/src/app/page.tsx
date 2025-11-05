import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import {
  getFeaturedProducts,
  getTrendingProducts,
  products,
} from "@/lib/products";

const journalEntries = [
  {
    title: "Inside the Atelier: Crafting Responsible Cashmere",
    excerpt:
      "We spent a season tracing our cashmere supply chain from the steppes of Mongolia back to our Brooklyn studio.",
    date: "April 8, 2024",
  },
  {
    title: "Color Forecast: Tactile Neutrals, Dynamic Layers",
    excerpt:
      "Our design team shares how they balance tone-on-tone palettes with structural silhouettes.",
    date: "March 21, 2024",
  },
];

export default function Home() {
  const featured = getFeaturedProducts();
  const trending = getTrendingProducts();

  return (
    <div className="space-y-24 pb-12">
      <section className="relative overflow-hidden rounded-3xl bg-zinc-900 text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1548883354-7622d03aca29?auto=format&fit=crop&w=1600&q=80"
            alt="Seasonal collection"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <div className="relative flex flex-col gap-12 px-6 py-20 md:flex-row md:items-end md:justify-between md:px-16">
          <div className="max-w-xl space-y-6">
            <span className="inline-flex rounded-full border border-white/40 px-3 py-1 text-xs uppercase tracking-[0.25em]">
              SS/24 Capsule
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-balance md:text-5xl">
              Tailoring the future of elevated essentials.
            </h1>
            <p className="text-base text-white/70 md:text-lg">
              Precision-crafted silhouettes, regenerative fabrics, and limited
              runs designed in our Brooklyn atelier.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
              >
                Explore the Collection
              </Link>
              <a
                href="#story"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/70"
              >
                Our Process
              </a>
            </div>
          </div>
          <div className="grid w-full max-w-xs gap-3 rounded-3xl bg-white/10 p-6 backdrop-blur-md md:max-w-sm">
            <p className="text-sm uppercase tracking-[0.35em] text-white/70">
              Featured Looks
            </p>
            {featured.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-3 transition hover:bg-white/20"
              >
                <div className="relative h-16 w-16 overflow-hidden rounded-xl">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-white/70">${item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[1fr_minmax(0,1.1fr)] md:items-center">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-zinc-200 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-500">
            Atelier Studio
          </span>
          <h2 className="text-3xl font-semibold text-zinc-900">
            Ensembles engineered for movement and longevity.
          </h2>
            <p className="text-base text-zinc-600">
              Each garment is sketched, prototyped, and engineered within our
              studio before being produced in micro-batches with partner
              workshops. We iterate until every seam sits just right, every
              fabric breathes, and every silhouette feels considered.
            </p>
            <div className="grid gap-4 text-sm text-zinc-600 sm:grid-cols-3">
              {[
                {
                  title: "Regenerative fibers",
                  body: "We commit to certified regenerative, recycled, or natural textiles across 92% of the line.",
                },
                {
                  title: "Tailored for motion",
                  body: "Every pattern block is tested on multiple body types to ensure a fluid, modern drape.",
                },
                {
                  title: "Radical transparency",
                  body: "We publish supply chain partners and cost breakdowns for each garment.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200/80 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm text-zinc-600">{item.body}</p>
                </div>
              ))}
            </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {trending.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section id="story" className="space-y-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex rounded-full border border-zinc-200 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-500">
              Craft Story
            </span>
            <h2 className="text-3xl font-semibold text-zinc-900">
              Designed in Brooklyn. Crafted globally with intention.
            </h2>
            <p className="text-base text-zinc-600">
              Our ateliers span Milan, Tokyo, and small-batch workshops across
              the globe. We work with partners who share our obsession with
              detail, fair labor, and regenerative practices.
            </p>
          </div>
          <Link
            href="/products"
            className="self-start rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900"
          >
            View Lookbook →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <div
              key={product.slug}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-zinc-200/70 transition hover:-translate-y-1 hover:ring-zinc-300"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={product.images[1] ?? product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                  {product.category}
                </p>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {product.name}
                </h3>
                <p className="text-sm text-zinc-600">
                  {product.description}
                </p>
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition hover:gap-3"
                >
                  Discover piece <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="journal"
        className="grid gap-12 rounded-3xl bg-white p-10 shadow-soft"
      >
        <div className="flex flex-col gap-3">
          <span className="inline-flex rounded-full border border-zinc-200 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-500">
            Journal
          </span>
          <h2 className="text-2xl font-semibold text-zinc-900">
            Field notes from our designers and technologists.
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {journalEntries.map((entry) => (
            <article
              key={entry.title}
              className="flex flex-col justify-between gap-6 rounded-3xl border border-zinc-200/80 p-6 transition hover:border-zinc-900"
            >
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                  {entry.date}
                </p>
                <h3 className="text-xl font-semibold text-zinc-900">
                  {entry.title}
                </h3>
                <p className="text-sm text-zinc-600">{entry.excerpt}</p>
              </div>
              <button className="self-start rounded-full border border-zinc-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900">
                Read Story
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
