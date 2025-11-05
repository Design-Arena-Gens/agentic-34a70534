'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart/CartProvider";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "About", href: "#story" },
  { label: "Journal", href: "#journal" },
];

export default function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-zinc-900"
        >
          Atelier Collective
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-zinc-900 ${
                  isActive ? "text-zinc-900" : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative inline-flex items-center gap-2 rounded-full border border-zinc-900 px-4 py-1.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
          >
            <span>Cart</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-xs text-white">
              {itemCount}
            </span>
          </Link>
          <button className="hidden rounded-full border border-zinc-300 px-4 py-1.5 text-sm font-semibold text-zinc-600 transition hover:border-zinc-900 hover:text-zinc-900 lg:inline-flex">
            Join Membership
          </button>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition hover:border-zinc-900 hover:text-zinc-900 md:hidden">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
