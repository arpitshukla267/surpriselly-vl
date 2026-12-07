"use client";

import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import HorizontalCarousel from "@/components/product/HorizontalCarousel";
import { useCatalog } from "@/features/products/components/CatalogProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

/* Replace each image with your own photo, e.g. "/images/shop-for/him.webp" */
const DEFAULT_IMAGE = "/images/products/hamper.webp";

const CARDS = [
  {
    id: "for-him",
    eyebrow: "Shop for him",
    title: "Thoughtful picks for him",
    image: DEFAULT_IMAGE,
    panel: "bg-[#f5f2ed]",
    fallbackHref: "/products?recipient=for-him",
  },
  {
    id: "for-her",
    eyebrow: "Shop for her",
    title: "Made to make her smile",
    image: DEFAULT_IMAGE,
    panel: "bg-[#eee7e4]",
    fallbackHref: "/products?recipient=for-her",
  },
  {
    id: "for-kids",
    eyebrow: "Shop for kids",
    title: "Joy for the little ones",
    image: DEFAULT_IMAGE,
    panel: "bg-[#e9eee7]",
    fallbackHref: "/products?recipient=for-kids",
  },
] as const;

/* Carousel gap is 16px: phone 1.5 cards, sm and up 3 cards */
const ITEM_WIDTH = "w-[calc((100%_-_16px)/1.5)] sm:w-[calc((100%_-_32px)/3)]";

export default function ShopByRecipient() {
  const { attributes } = useCatalog();

  return (
    <section
      aria-label="Shop by recipient"
      className={`${poppins.className} w-full bg-purple-50 py-10 lg:py-14`}
    >
      <div className="mx-auto max-w-[95vw] px-4 sm:px-6 lg:px-10">
        <div>
          <HorizontalCarousel
            label="Shop by recipient"
            itemClassName={ITEM_WIDTH}
          >
            {CARDS.map((card) => {
              const href =
                attributes.recipient.values.find((v) => v.id === card.id)
                  ?.href ?? card.fallbackHref;

              return (
                <Link
                  key={card.id}
                  href={href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(min-width: 640px) 33vw, 66vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col items-center px-4 py-6 text-center sm:py-7 ${card.panel}`}
                  >
                    <p className="text-[11px] font-normal uppercase tracking-[0.14em] text-neutral-500 sm:text-xs">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-2xl">
                      {card.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-purple-900">
                      Explore
                      <ArrowUpRight size={15} strokeWidth={2} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </HorizontalCarousel>
        </div>
      </div>
    </section>
  );
}
