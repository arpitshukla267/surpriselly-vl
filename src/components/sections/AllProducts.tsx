import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Category = {
  title: string;
  count: string;
  href: string;
  image: string;
};

const CATEGORIES: Category[] = [
  {
    title: "Gift Hampers",
    count: "120+ Products",
    href: "/gift-hampers",
    image: "/categories/gift-hampers.png",
  },
  {
    title: "Corporate Gifts",
    count: "80+ Products",
    href: "/corporate-gifting",
    image: "/categories/corporate-gifts.png",
  },
  {
    title: "Self Care Hampers",
    count: "60+ Products",
    href: "/gift-hampers/self-care",
    image: "/categories/self-care.png",
  },
  {
    title: "Gourmet Hampers",
    count: "90+ Products",
    href: "/gift-hampers/gourmet",
    image: "/categories/gourmet.png",
  },
  {
    title: "Personalized Gifts",
    count: "70+ Products",
    href: "/personalized-gifts",
    image: "/categories/personalized.png",
  },
  {
    title: "Combo Hampers",
    count: "50+ Products",
    href: "/gift-hampers/combo",
    image: "/categories/combo.png",
  },
  {
    title: "Eco-Friendly Gifts",
    count: "40+ Products",
    href: "/eco-friendly-gifts",
    image: "/categories/eco-friendly.png",
  },
  {
    title: "Festive Collection",
    count: "100+ Products",
    href: "/occasions/festive",
    image: "/categories/festive.png",
  },
];

export default function AllProducts() {
  return (
    <section className="w-full bg-white py-10 lg:py-14">
      <div className="mx-auto max-w-[1536px] px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-800">
              Explore More
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-neutral-950 md:text-5xl">
              All Products
            </h2>
            <p className="mt-2 text-lg text-neutral-500">
              Browse our complete range of curated gift hampers.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <div className="relative hidden h-24 w-32 md:block">
              <Image
                src="/all-products-illustration.png"
                alt=""
                fill
                sizes="128px"
                className="object-contain"
              />
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-6 py-3 text-[15px] font-semibold text-purple-900 transition-colors hover:bg-purple-200"
            >
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Category grid */}
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <li key={c.title}>
              <Link
                href={c.href}
                className="group block overflow-hidden rounded-3xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-rose-50">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between px-5 py-4">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-neutral-950">
                      {c.title}
                    </h3>
                    <p className="text-sm text-neutral-500">{c.count}</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-900 transition-colors group-hover:bg-purple-200">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
