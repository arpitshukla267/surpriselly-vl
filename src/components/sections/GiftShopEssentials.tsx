"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Plus, Zap } from "lucide-react";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  href: string;
};

const PRODUCTS: Product[] = [
  {
    id: "teddy-bear",
    name: "Soft Teddy Bear (12 inch)",
    price: 599,
    image: "/essentials/teddy-bear.png",
    href: "/products/teddy-bear",
  },
  {
    id: "personalized-mug",
    name: "Personalized Mug",
    price: 399,
    image: "/essentials/personalized-mug.png",
    href: "/products/personalized-mug",
  },
  {
    id: "mens-bracelet",
    name: "Men's Bracelet",
    price: 799,
    image: "/essentials/mens-bracelet.png",
    href: "/products/mens-bracelet",
  },
  {
    id: "heart-pendant",
    name: "Heart Pendant",
    price: 1299,
    image: "/essentials/heart-pendant.png",
    href: "/products/heart-pendant",
  },
  {
    id: "eau-de-parfum",
    name: "Eau de Parfum (50 ml)",
    price: 999,
    image: "/essentials/eau-de-parfum.png",
    href: "/products/eau-de-parfum",
  },
  {
    id: "premium-chocolates",
    name: "Premium Chocolates",
    price: 699,
    image: "/essentials/premium-chocolates.png",
    href: "/products/premium-chocolates",
  },
];

const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function GiftShopEssentials() {
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAdd = (id: string) => {
    // TODO: cart me add karne ka logic yaha lagao
    console.log("Add to cart:", id);
  };

  return (
    <section className="w-full bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-[1536px] px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-neutral-900">
              <Zap size={16} className="fill-orange-500 text-orange-500" />
              Same Day Delivery
            </span>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-neutral-950 md:text-5xl">
              Gift Shop Essentials
            </h2>
            <p className="mt-2 text-lg text-neutral-500">
              Hampers, gifts and everyday essentials — delivered the same day in
              your city.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3 text-[15px] font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
          >
            View All Products
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Product grid */}
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {PRODUCTS.map((p) => {
            const liked = wishlist.has(p.id);
            return (
              <li
                key={p.id}
                className="overflow-hidden rounded-2xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
              >
                <div className="relative aspect-[4/3] w-full bg-rose-50">
                  <Link href={p.href} aria-label={p.name}>
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </Link>

                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-900">
                    <Zap
                      size={12}
                      className="fill-orange-500 text-orange-500"
                    />
                    Same Day
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    aria-label={
                      liked ? "Remove from wishlist" : "Add to wishlist"
                    }
                    aria-pressed={liked}
                    className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow transition-transform hover:scale-110"
                  >
                    <Heart
                      size={18}
                      className={
                        liked ? "fill-red-500 text-red-500" : "text-red-700"
                      }
                    />
                  </button>
                </div>

                <div className="p-3.5">
                  <Link href={p.href}>
                    <h3 className="truncate text-sm font-medium text-neutral-900">
                      {p.name}
                    </h3>
                  </Link>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-xl font-bold text-purple-950">
                      {formatPrice(p.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(p.id)}
                      aria-label={`Add ${p.name} to cart`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-100 text-purple-900 transition-colors hover:bg-purple-200"
                    >
                      <Plus size={18} />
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
