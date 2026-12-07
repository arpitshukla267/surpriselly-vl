import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { ArrowRight, Gift } from "lucide-react";
import HorizontalCarousel from "@/components/product/HorizontalCarousel";
import { CATEGORIES } from "@/features/products/services/categories";
import { PRODUCTS } from "@/features/products/services/products";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const DEFAULT_CATEGORY_IMAGE = "/images/products/hamper.webp";

export default function AllProducts() {
  const featuredCategories = CATEGORIES.filter(
    (category) => "showOnHome" in category && category.showOnHome,
  );

  return (
    <section className={`${poppins.className} w-full bg-white py-10 lg:py-14`}>
      <div className="mx-auto max-w-[95vw] px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-medium tracking-tight text-neutral-900 md:text-4xl">
              All Products
            </h2>
            <p className="mt-2 text-base font-light text-neutral-500 md:text-lg">
              Browse our complete range of curated gift hampers.
            </p>
          </div>

          {/* Desktop: beside the heading */}
          <Link
            href="/products"
            className="hidden items-center gap-2 rounded-full border border-neutral-900 px-6 py-2.5 text-sm font-normal text-neutral-900 transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95 md:inline-flex"
          >
            View All Products
            <ArrowRight size={16} strokeWidth={1.75} />
          </Link>
        </div>

        {/* Category carousel */}
        <div className="mt-8">
          <HorizontalCarousel
            label="Product categories"
            itemClassName="w-[min(86vw,340px)] sm:w-[320px] lg:w-[340px]"
          >
            {featuredCategories.map((category) => {
              const productCount = PRODUCTS.filter(
                (product) =>
                  product.categoryId === category.id ||
                  product.additionalCategoryIds?.includes(category.id),
              ).length;

              return (
                <div key={category.id} className="h-full">
                  <Link
                    href={category.href}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rose-200/60 bg-rose-50 transition-all duration-300 ease-out hover:border-purple-900 hover:bg-purple-900 hover:shadow-[0_12px_32px_-12px_rgba(59,7,100,0.45)]"
                  >
                    {/* Image with fade into content */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={DEFAULT_CATEGORY_IMAGE}
                        alt={category.label}
                        fill
                        sizes="(min-width: 1024px) 340px, (min-width: 640px) 320px, 86vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      {/* Default fade (rose) */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-rose-50 via-rose-50/60 to-transparent transition-opacity duration-300 group-hover:opacity-0" />

                      {/* Hover fade (dark purple, matches card bg on hover) */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-purple-900 via-purple-900/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>

                    {/* Content */}
                    <div className="flex items-center justify-between gap-3 px-5 pb-5 pt-0">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-medium tracking-tight text-neutral-900 transition-colors duration-300 group-hover:text-white">
                          {category.label}
                        </h3>
                        <p className="mt-0.5 text-sm font-light text-neutral-500 transition-colors duration-300 group-hover:text-purple-200">
                          {productCount > 0
                            ? `${productCount} featured product${productCount === 1 ? "" : "s"}`
                            : "Explore collection"}
                        </p>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-500 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-purple-800">
                        <ArrowRight size={18} strokeWidth={1.75} />
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </HorizontalCarousel>
        </div>

        {/* Phone: below the cards */}
        <div className="mt-6 flex justify-center md:hidden">
          <Link
            href="/products"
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
