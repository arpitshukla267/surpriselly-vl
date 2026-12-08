"use client";

import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";
import HomeProductCard from "@/components/product/HomeProductCard";
import { useCatalog } from "@/features/products/components/CatalogProvider";

export default function WishlistPage() {
  const { products, wishlistIds } = useCatalog();
  const wishlistedProducts = products.filter((p) =>
    wishlistIds.includes(p.id),
  );

  return (
    <main className="mx-auto min-h-[70vh] max-w-[100vw] bg-white px-3 py-8 text-neutral-900 sm:px-6 md:max-w-[95vw] lg:px-10 lg:py-12">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl md:text-4xl">
            Your Wishlist
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {wishlistedProducts.length === 0
              ? "Save gifts you love to revisit anytime."
              : `${wishlistedProducts.length} saved ${
                  wishlistedProducts.length === 1 ? "item" : "items"
                }`}
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-900 transition-colors hover:border-purple-900 hover:text-purple-900 sm:text-sm"
        >
          Browse Gifts
          <ArrowRight size={14} />
        </Link>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-purple-100 bg-purple-50/60 px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-purple-800 shadow-sm">
            <Heart size={26} strokeWidth={1.75} />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-neutral-900 sm:text-xl">
            Your wishlist is empty
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-neutral-600">
            Tap the heart icon on any hamper, cake, or gift to save it here for
            later.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-purple-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-800"
          >
            <ShoppingBag size={16} />
            Explore All Gifts
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {wishlistedProducts.map((product) => (
            <HomeProductCard
              key={product.id}
              product={product}
              addButton="cart"
            />
          ))}
        </div>
      )}
    </main>
  );
}
