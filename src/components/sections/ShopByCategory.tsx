"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Cake,
  Candy,
  ChevronDown,
  ChevronRight,
  Coffee,
  Flower2,
  Gamepad2,
  Gem,
  Gift,
  Heart,
  Home,
  LayoutGrid,
  PartyPopper,
  SlidersHorizontal,
  SprayCan,
  ShoppingCart,
  Star,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* ---------------------------- Data ---------------------------- */

type CategoryId =
  | "all"
  | "cakes"
  | "flowers"
  | "chocolates"
  | "toys"
  | "jewellery"
  | "mugs"
  | "decor"
  | "perfumes"
  | "party"
  | "personalized";

const CATEGORIES: { id: CategoryId; label: string; icon: LucideIcon }[] = [
  { id: "all", label: "All Products", icon: LayoutGrid },
  { id: "cakes", label: "Cakes & Bakery", icon: Cake },
  { id: "flowers", label: "Flowers", icon: Flower2 },
  { id: "chocolates", label: "Chocolates", icon: Candy },
  { id: "toys", label: "Toys & Games", icon: Gamepad2 },
  { id: "jewellery", label: "Jewellery", icon: Gem },
  { id: "mugs", label: "Mugs & Drinkware", icon: Coffee },
  { id: "decor", label: "Home & Decor", icon: Home },
  { id: "perfumes", label: "Perfumes & Fragrances", icon: SprayCan },
  { id: "party", label: "Party Essentials", icon: PartyPopper },
  { id: "personalized", label: "Personalized Gifts", icon: Gift },
];

type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  rating: number;
  reviews: number;
  brand: string;
  category: CategoryId;
  sameDay: boolean;
  image: string;
  href: string;
};

const PRODUCTS: Product[] = [
  {
    id: "choc-truffle-cake",
    name: "Chocolate Truffle Cake",
    subtitle: "500 g",
    price: 699,
    rating: 4.8,
    reviews: 2100,
    brand: "Sweet Tooth",
    category: "cakes",
    sameDay: true,
    image: "/listing/chocolate-truffle-cake.png",
    href: "/products/chocolate-truffle-cake",
  },
  {
    id: "red-rose-bouquet",
    name: "Red Rose Bouquet",
    subtitle: "12 Roses",
    price: 599,
    rating: 4.8,
    reviews: 1400,
    brand: "Bloom Co",
    category: "flowers",
    sameDay: true,
    image: "/listing/red-rose-bouquet.png",
    href: "/products/red-rose-bouquet",
  },
  {
    id: "soft-teddy-bear",
    name: "Soft Teddy Bear",
    subtitle: "12 inch",
    price: 699,
    rating: 4.8,
    reviews: 3200,
    brand: "Cuddle Club",
    category: "toys",
    sameDay: true,
    image: "/listing/soft-teddy-bear.png",
    href: "/products/soft-teddy-bear",
  },
  {
    id: "perfume-for-her",
    name: "Perfume for Her",
    subtitle: "50 ml",
    price: 899,
    rating: 4.7,
    reviews: 760,
    brand: "Bella",
    category: "perfumes",
    sameDay: true,
    image: "/listing/perfume-for-her.png",
    href: "/products/perfume-for-her",
  },
  {
    id: "assorted-chocolate-box",
    name: "Assorted Chocolate Box",
    subtitle: "12 pcs",
    price: 499,
    rating: 4.7,
    reviews: 980,
    brand: "Sweet Tooth",
    category: "chocolates",
    sameDay: true,
    image: "/listing/assorted-chocolate-box.png",
    href: "/products/assorted-chocolate-box",
  },
  {
    id: "personalized-mug",
    name: "Personalized Mug",
    subtitle: "Custom Text",
    price: 349,
    rating: 4.7,
    reviews: 820,
    brand: "Giftify",
    category: "mugs",
    sameDay: true,
    image: "/listing/personalized-mug.png",
    href: "/products/personalized-mug",
  },
];

/* ------------------------- Filter options ------------------------- */

const PRICE_OPTIONS = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Under ₹500", min: 0, max: 499 },
  { label: "₹500 – ₹800", min: 500, max: 800 },
  { label: "Above ₹800", min: 801, max: Infinity },
];

const RATING_OPTIONS = [
  { label: "Any", value: 0 },
  { label: "4★ & Above", value: 4 },
  { label: "4.5★ & Above", value: 4.5 },
];

const DELIVERY_OPTIONS = [
  { label: "Any", value: "any" },
  { label: "Same Day", value: "same-day" },
];

const SORT_OPTIONS = [
  { label: "Popular", value: "popular" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating", value: "rating" },
];

const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const formatReviews = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K` : `${n}`;

/* --------------------------- Dropdown --------------------------- */

type Option = { label: string; value: string };

function Dropdown({
  prefix,
  valueLabel,
  options,
  selected,
  onSelect,
  icon,
  align = "left",
}: {
  prefix: string;
  valueLabel?: string;
  options: Option[];
  selected: string;
  onSelect: (value: string) => void;
  icon?: React.ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] text-neutral-900 shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-md"
      >
        {icon}
        <span className="font-medium">{prefix}</span>
        {valueLabel && <span className="text-neutral-700">{valueLabel}</span>}
        <ChevronDown
          size={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute top-full z-30 mt-2 min-w-[180px] overflow-hidden rounded-2xl border border-neutral-100 bg-white py-1.5 shadow-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                role="option"
                aria-selected={selected === o.value}
                onClick={() => {
                  onSelect(o.value);
                  setOpen(false);
                }}
                className={`block w-full px-4 py-2 text-left text-sm hover:bg-purple-50 ${
                  selected === o.value
                    ? "font-semibold text-purple-800"
                    : "text-neutral-700"
                }`}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------------------------- Section ---------------------------- */

export default function ShopByCategory() {
  const [category, setCategory] = useState<CategoryId>("all");
  const [delivery, setDelivery] = useState("same-day");
  const [priceIdx, setPriceIdx] = useState("0");
  const [brand, setBrand] = useState("all");
  const [rating, setRating] = useState("4");
  const [sort, setSort] = useState("popular");
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const chipsRef = useRef<HTMLDivElement>(null);

  const brandOptions: Option[] = useMemo(
    () => [
      { label: "All brands", value: "all" },
      ...Array.from(new Set(PRODUCTS.map((p) => p.brand))).map((b) => ({
        label: b,
        value: b,
      })),
    ],
    [],
  );

  const resetFilters = () => {
    setCategory("all");
    setDelivery("any");
    setPriceIdx("0");
    setBrand("all");
    setRating("0");
    setSort("popular");
  };

  const products = useMemo(() => {
    const price = PRICE_OPTIONS[Number(priceIdx)];
    const minRating = Number(rating);

    const list = PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (delivery === "any" || p.sameDay) &&
        p.price >= price.min &&
        p.price <= price.max &&
        (brand === "all" || p.brand === brand) &&
        p.rating >= minRating,
    );

    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return [...list].sort((a, b) => b.reviews - a.reviews);
    }
  }, [category, delivery, priceIdx, brand, rating, sort]);

  const toggleWishlist = (id: string) =>
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const handleAdd = (id: string) => {
    // TODO: cart me add karne ka logic yaha lagao
    console.log("Add to cart:", id);
  };

  const scrollChips = () =>
    chipsRef.current?.scrollBy({ left: 400, behavior: "smooth" });

  return (
    <section className="w-full bg-white py-8 lg:py-10">
      <div className="mx-auto max-w-[1536px] px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-800">
            Find the perfect gift
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-neutral-950 md:text-5xl">
            Shop by Category
          </h2>
        </div>

        {/* Category chips */}
        <div className="relative">
          <div
            ref={chipsRef}
            className="flex gap-3 overflow-x-auto scroll-smooth px-1 py-2 pr-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map(({ id, label, icon: Icon }) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  aria-pressed={active}
                  className={`flex h-[110px] w-[110px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl px-2 text-center text-sm font-medium leading-tight transition-all ${
                    active
                      ? "bg-purple-100 text-purple-900 shadow-[0_0_0_2px_rgba(168,85,247,0.35)]"
                      : "bg-white text-neutral-900 shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 hover:shadow-md"
                  }`}
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="text-purple-700"
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={scrollChips}
            aria-label="Scroll categories"
            className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md hover:bg-neutral-50"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Filter bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-2 rounded-full bg-purple-50 px-5 py-3 text-[15px] font-medium text-neutral-900 transition-colors hover:bg-purple-100"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>

            <Dropdown
              prefix="Delivery:"
              valueLabel={
                DELIVERY_OPTIONS.find((o) => o.value === delivery)?.label
              }
              icon={<Zap size={16} className="fill-green-500 text-green-500" />}
              options={DELIVERY_OPTIONS}
              selected={delivery}
              onSelect={setDelivery}
            />

            <Dropdown
              prefix="Price"
              valueLabel={
                priceIdx === "0"
                  ? undefined
                  : PRICE_OPTIONS[Number(priceIdx)].label
              }
              options={PRICE_OPTIONS.map((o, i) => ({
                label: o.label,
                value: String(i),
              }))}
              selected={priceIdx}
              onSelect={setPriceIdx}
            />

            <Dropdown
              prefix="Brand"
              valueLabel={brand === "all" ? undefined : brand}
              options={brandOptions}
              selected={brand}
              onSelect={setBrand}
            />

            <Dropdown
              prefix="Rating"
              valueLabel={
                rating === "0"
                  ? undefined
                  : RATING_OPTIONS.find((o) => String(o.value) === rating)
                      ?.label
              }
              options={RATING_OPTIONS.map((o) => ({
                label: o.label,
                value: String(o.value),
              }))}
              selected={rating}
              onSelect={setRating}
            />
          </div>

          <Dropdown
            prefix="Sort by:"
            valueLabel={SORT_OPTIONS.find((o) => o.value === sort)?.label}
            options={SORT_OPTIONS}
            selected={sort}
            onSelect={setSort}
            align="right"
          />
        </div>

        {/* Product grid */}
        {products.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-neutral-50 py-16 text-center">
            <p className="text-lg font-semibold text-neutral-900">
              Koi product nahi mila
            </p>
            <p className="mt-1 text-neutral-500">
              Filters change karke dobara try karo.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-purple-700 px-6 py-2.5 text-sm font-medium text-white hover:bg-purple-800"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((p) => {
              const liked = wishlist.has(p.id);
              return (
                <li
                  key={p.id}
                  className="flex overflow-hidden rounded-3xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                >
                  {/* Image */}
                  <div className="relative aspect-square w-[46%] shrink-0 bg-rose-50">
                    <Link href={p.href} aria-label={p.name}>
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(min-width: 1280px) 16vw, (min-width: 768px) 22vw, 46vw"
                        className="object-cover"
                      />
                    </Link>

                    {p.sameDay && (
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-neutral-900">
                        <Zap
                          size={12}
                          className="fill-green-600 text-green-600"
                        />
                        Same Day
                      </span>
                    )}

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
                          liked
                            ? "fill-red-500 text-red-500"
                            : "text-neutral-900"
                        }
                      />
                    </button>
                  </div>

                  {/* Details */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                    <div>
                      <Link href={p.href}>
                        <h3 className="text-lg font-bold leading-tight tracking-tight text-neutral-950">
                          {p.name}
                        </h3>
                      </Link>
                      <p className="mt-1 text-sm text-neutral-500">
                        {p.subtitle}
                      </p>
                    </div>

                    <div>
                      <p className="text-xl font-bold text-neutral-950">
                        {formatPrice(p.price)}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-sm text-neutral-600">
                        <Star
                          size={15}
                          className="fill-amber-400 text-amber-400"
                        />
                        {p.rating} ({formatReviews(p.reviews)})
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(p.id)}
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-800"
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
