"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Crown, Heart, Info } from "lucide-react";

type Product = {
  id: string;
  name: string;
  items: string[];
  price: number;
  originalPrice: number;
  image: string;
  delivery: string;
  bestseller?: boolean;
  href: string;
};

const PRODUCTS: Product[] = [
  {
    id: "birthday-bliss",
    name: "Birthday Bliss Hamper",
    items: ["Roses", "Chocolates", "Teddy", "Card"],
    price: 1499,
    originalPrice: 1799,
    image: "/products/birthday-bliss.png",
    delivery: "Sat, 28 Nov",
    bestseller: true,
    href: "/hampers/birthday-bliss",
  },
  {
    id: "self-care-escape",
    name: "Self Care Escape Hamper",
    items: ["Body Care", "Candle", "Towel", "Relax Kit"],
    price: 1599,
    originalPrice: 1899,
    image: "/products/self-care-escape.png",
    delivery: "Sat, 28 Nov",
    href: "/hampers/self-care-escape",
  },
  {
    id: "anniversary-love",
    name: "Anniversary Love Hamper",
    items: ["Roses", "Chocolates", "Scented Candle"],
    price: 1799,
    originalPrice: 1999,
    image: "/products/anniversary-love.png",
    delivery: "Sat, 28 Nov",
    href: "/hampers/anniversary-love",
  },
  {
    id: "corporate-welcome",
    name: "Corporate Welcome Hamper",
    items: ["Bottle", "Notebook", "Pen", "Premium Kit"],
    price: 1699,
    originalPrice: 1999,
    image: "/products/corporate-welcome.png",
    delivery: "Sat, 28 Nov",
    href: "/hampers/corporate-welcome",
  },
];

const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const discountPercent = (price: number, original: number) =>
  Math.round(((original - price) / original) * 100);

export default function BestsellingHampers() {
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="w-full bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-[1536px] px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-800">
              Curated Favorites
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-neutral-950 md:text-5xl">
              Bestselling Hampers
            </h2>
            <p className="mt-2 text-lg text-neutral-500">
              Our most loved hampers, handpicked for every special moment.
            </p>
          </div>

          <Link
            href="/gift-hampers?sort=bestsellers"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-neutral-900 shadow-md ring-1 ring-neutral-100 transition-shadow hover:shadow-lg"
          >
            View All Bestsellers
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Cards */}
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => {
            const liked = wishlist.has(p.id);
            return (
              <li
                key={p.id}
                className="overflow-hidden rounded-3xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] w-full bg-rose-50">
                  <Link href={p.href} aria-label={p.name}>
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </Link>

                  {p.bestseller && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-purple-900 px-3 py-1.5 text-xs font-semibold text-white">
                      <Crown size={14} />
                      Bestseller
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    aria-label={
                      liked ? "Remove from wishlist" : "Add to wishlist"
                    }
                    aria-pressed={liked}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow transition-transform hover:scale-110"
                  >
                    <Heart
                      size={20}
                      className={
                        liked ? "fill-red-500 text-red-500" : "text-neutral-800"
                      }
                    />
                  </button>
                </div>

                {/* Details */}
                <div className="p-5">
                  <Link href={p.href}>
                    <h3 className="text-xl font-bold tracking-tight text-neutral-950">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="mt-1 text-sm text-neutral-500">
                    {p.items.join(" • ")}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-2xl font-bold text-purple-950">
                      {formatPrice(p.price)}
                    </span>
                    <span className="text-base text-neutral-400 line-through">
                      {formatPrice(p.originalPrice)}
                    </span>
                    <span className="rounded-full bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-800">
                      {discountPercent(p.price, p.originalPrice)}% OFF
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                    <div className="flex items-center gap-2.5">
                      <CalendarDays
                        size={24}
                        strokeWidth={1.5}
                        className="text-neutral-700"
                      />
                      <div className="leading-tight">
                        <p className="text-xs text-neutral-600">
                          Earliest Delivery
                        </p>
                        <p className="text-sm font-bold text-neutral-950">
                          {p.delivery}
                        </p>
                      </div>
                      <span title="Delivery date depends on your pincode and stock">
                        <Info size={16} className="text-neutral-500" />
                      </span>
                    </div>

                    <button
                      type="button"
                      className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
