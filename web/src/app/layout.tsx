import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Atelier Collective",
    default: "Atelier Collective — Elevated Wardrobe Essentials",
  },
  description:
    "Atelier Collective is a modern clothing house crafting elevated essentials with responsible materials and impeccable tailoring.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-zinc-50 text-zinc-900 antialiased`}
      >
        <CartProvider>
          <div className="bg-[radial-gradient(circle_at_top,_rgba(244,244,255,0.65),_transparent_55%)]">
            <Header />
            <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-12 md:px-8">
              {children}
            </main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
