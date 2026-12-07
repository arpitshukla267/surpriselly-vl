"use client";

import Link from "next/link";
import { Poppins } from "next/font/google";
import { ArrowRight, Gift, ShoppingCart, Truck, Zap } from "lucide-react";
import HorizontalCarousel from "@/components/product/HorizontalCarousel";
import HomeProductCard from "@/components/product/HomeProductCard";
import { useCatalog } from "@/features/products/components/CatalogProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const ITEM_WIDTH =
  "w-[calc((100%_-_16px)/1.5)] sm:w-[calc((100%_-_32px)/3)] lg:w-[calc((100%_-_48px)/4)] xl:w-[calc((100%_-_64px)/5)]";

export default function GiftShopEssentials() {
  const { collections, getProductsByCollection } = useCatalog();
  const collection = collections.essentials;
  const products = getProductsByCollection("essentials");

  return (
    <section className={`${poppins.className} w-full bg-white py-10 lg:py-14`}>
      <div className="mx-auto max-w-[95vw] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-medium tracking-tight text-neutral-900 md:text-4xl">
              {collection.label}
            </h2>
            <p className="mt-2 text-base font-light text-neutral-500 md:text-lg">
              {collection.description}
            </p>
          </div>

          {/* Desktop: beside the heading */}
          <Link
            href={collection.href}
            className="hidden items-center gap-2 rounded-full border border-neutral-900 px-6 py-2.5 text-sm font-normal text-neutral-900 transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95 md:inline-flex"
          >
            View All Products
            <ArrowRight size={16} strokeWidth={1.75} />
          </Link>
        </div>

        <div className="mt-8">
          <HorizontalCarousel
            label="Gift shop essentials"
            itemClassName={ITEM_WIDTH}
          >
            {products.map((p) => (
              <HomeProductCard
                key={p.id}
                product={p}
                addButton="cart"
                show={{ divider: false }}
                badge={
                  <>
                    <Zap size={12} className="fill-white" />
                    Same Day Delivery
                  </>
                }
                badgeClassName="whitespace-nowrap !bg-emerald-600 !text-white"
                deliveryNote={
                  <span className="inline-flex w-full items-center justify-start gap-1.5 text-xs font-medium text-emerald-700 sm:text-sm">
                    <Truck size={16} strokeWidth={1.75} />
                    Get it today
                  </span>
                }
                buttonLabel={
                  <>
                    <ShoppingCart size={14} />
                    Add to Cart
                  </>
                }
              />
            ))}
          </HorizontalCarousel>
        </div>

        {/* Phone: below the cards */}
        <div className="mt-6 flex justify-center md:hidden">
          <Link
            href={collection.href}
            className="inline-flex items-center gap-2 border-b-2 border-purple-900 pb-1 text-xs font-semibold text-purple-900 transition-opacity duration-200 hover:opacity-70 active:scale-95"
          >
            <Gift size={14} strokeWidth={2} />
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
