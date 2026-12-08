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

const THRESHOLD = 10;
const LIMIT = 6;

const ITEM_WIDTH =
  "w-[calc((100%_-_16px)/1.5)] sm:w-[calc((100%_-_32px)/3)] lg:w-[calc((100%_-_48px)/4)] xl:w-[calc((100%_-_64px)/5)]";

export default function AlmostSoldOutSection() {
  const { collections, getProductsByCollection } = useCatalog();
  const collection = collections.bestseller;
  const VIEW_ALL_HREF = `${collection.href}?filter=almost-sold-out`;

  // Popular (bestseller) + low stock, sabse kam stock pehle
  const lowStock = getProductsByCollection("bestseller")
    .flatMap((product) => {
      const stock = product.stock;
      return stock !== undefined && stock > 0 && stock <= THRESHOLD
        ? [{ product, stock }]
        : [];
    })
    .sort((a, b) => a.stock - b.stock)
    .slice(0, LIMIT);

  if (lowStock.length === 0) return null;

  return (
    <section
      aria-labelledby="almost-sold-out-heading"
      className={`${poppins.className} w-full bg-white py-10 lg:py-14`}
    >
      <div className="mx-auto max-w-[100vw] md:max-w-[95vw] px-3 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="flex items-center justify-between gap-3 md:items-end">
          <div className="min-w-0">
            <h2
              id="almost-sold-out-heading"
              className="text-xl font-medium tracking-tight text-neutral-900 sm:text-2xl md:text-4xl"
            >
              Almost Sold Out
            </h2>
            <p className="mt-1 text-xs font-light text-neutral-500 sm:text-sm md:mt-2 md:text-lg">
              Low-stock popular products
            </p>
          </div>

          {/* Mobile: right corner in same row */}
          <Link
            href={VIEW_ALL_HREF}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#fa5a45] transition-opacity duration-200 hover:opacity-75 active:scale-95 md:hidden"
          >
            View All
            <ArrowRight size={14} strokeWidth={2} />
          </Link>

          {/* Desktop: beside the heading */}
          <Link
            href={VIEW_ALL_HREF}
            className="hidden items-center gap-2 rounded-full border border-neutral-900 px-6 py-2.5 text-sm font-normal text-neutral-900 transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95 md:inline-flex"
          >
            View All Almost Sold Out
            <ArrowRight size={16} strokeWidth={1.75} />
          </Link>
        </div>

        {/* Mobile: 2 rows x 2 cols */}
        <div className="mt-5 grid grid-cols-2 gap-x-2 gap-y-4 md:hidden">
          {lowStock.slice(0, 4).map(({ product, stock }) => (
            <HomeProductCard
              key={product.id}
              product={product}
              addButton="cart"
              stockLeft={stock}
              stockThreshold={THRESHOLD}
              buttonVariant="danger"
              buttonLabel={
                <>
                  <ShoppingBag size={14} />
                  Grab Now
                </>
              }
            />
          ))}
        </div>

        {/* Desktop: carousel */}
        <div className="mt-8 hidden md:block">
          <HorizontalCarousel
            label="Almost sold out products"
            itemClassName={ITEM_WIDTH}
          >
            {lowStock.map(({ product, stock }) => (
              <HomeProductCard
                key={product.id}
                product={product}
                addButton="cart"
                stockLeft={stock}
                stockThreshold={THRESHOLD}
                buttonVariant="danger"
                buttonLabel={
                  <>
                    <ShoppingBag size={14} />
                    Grab Now
                  </>
                }
              />
            ))}
          </HorizontalCarousel>
        </div>
      </div>
    </section>
  );
}
