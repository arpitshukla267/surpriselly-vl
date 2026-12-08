"use client";

import Link from "next/link";
import { Poppins } from "next/font/google";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";
import HorizontalCarousel from "@/components/product/HorizontalCarousel";
import HomeProductCard from "@/components/product/HomeProductCard";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const LIMIT = 10;

const ITEM_WIDTH =
  "w-[calc((100%_-_16px)/1.5)] sm:w-[calc((100%_-_32px)/3)] lg:w-[calc((100%_-_48px)/4)] xl:w-[calc((100%_-_64px)/5)]";

export default function TrendingGiftsSection() {
  const { collections, getProductsByCollection } = useCatalog();
  const collection = collections.trending;
  const products = getProductsByCollection("trending").slice(0, LIMIT);

  if (products.length === 0) return null;

  return (
    <section
      aria-labelledby="trending-gifts-heading"
      className={`${poppins.className} w-full bg-white py-10 lg:py-14`}
    >
      <div className="mx-auto max-w-[100vw] md:max-w-[95vw] px-3 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="flex items-center justify-between gap-3 md:items-end">
          <div className="min-w-0">
            <h2
              id="trending-gifts-heading"
              className="text-xl font-medium tracking-tight text-neutral-900 sm:text-2xl md:text-4xl"
            >
              Trending Gifts
            </h2>
            <p className="mt-1 text-xs font-light text-neutral-500 sm:text-sm md:mt-2 md:text-lg">
              Gifts everyone is picking right now
            </p>
          </div>

          {/* Mobile: right corner in same row */}
          <Link
            href={collection.href}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-purple-900 transition-opacity duration-200 hover:opacity-75 active:scale-95 md:hidden"
          >
            View All
            <ArrowRight size={14} strokeWidth={2} />
          </Link>

          {/* Desktop: beside the heading */}
          <Link
            href={collection.href}
            className="hidden items-center gap-2 rounded-full border border-neutral-900 px-6 py-2.5 text-sm font-normal text-neutral-900 transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95 md:inline-flex"
          >
            View All Trending
            <ArrowRight size={16} strokeWidth={1.75} />
          </Link>
        </div>

        {/* Mobile: 2 rows x 2 cols */}
        <div className="mt-5 grid grid-cols-2 gap-x-2 gap-y-4 md:hidden">
          {products.slice(0, 4).map((product) => (
            <HomeProductCard
              key={product.id}
              product={product}
              badgeMode="trending"
              addButton="cart"
              buttonLabel={
                <>
                  <ShoppingBag size={14} />
                  Add to Cart
                </>
              }
              show={{ deliveryInfo: false }}
              buttonShape="rounded"
              buttonColors={{
                idle: "border-purple-900 bg-purple-900 text-white hover:cursor-pointer hover:bg-white hover:text-purple-900",
                added:
                  "border-emerald-600 bg-emerald-600 text-white hover:cursor-pointer",
              }}
            />
          ))}
        </div>

        {/* Desktop: carousel */}
        <div className="mt-8 hidden md:block">
          <HorizontalCarousel label="Trending gifts" itemClassName={ITEM_WIDTH}>
            {products.map((product) => (
              <HomeProductCard
                key={product.id}
                product={product}
                badgeMode="trending"
                addButton="cart"
                buttonLabel={
                  <>
                    <ShoppingBag size={14} />
                    Add to Cart
                  </>
                }
                show={{ deliveryInfo: false }}
                buttonShape="rounded"
                buttonColors={{
                  idle: "border-purple-900 bg-purple-900 text-white hover:cursor-pointer hover:bg-white hover:text-purple-900",
                  added:
                    "border-emerald-600 bg-emerald-600 text-white hover:cursor-pointer",
                }}
              />
            ))}
          </HorizontalCarousel>
        </div>
      </div>
    </section>
  );
}
