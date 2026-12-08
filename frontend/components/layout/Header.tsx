"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Heart, MapPin, Search, ShoppingBag, User } from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

type HeaderProps = {
  city?: string;
};

/* Links per column in a dropdown. More links = more columns */
const MAX_ROWS = 6;

function Logo({ small = false }: { small?: boolean }) {
  return (
    <Link href="/" className="flex flex-col items-start leading-none">
      <svg
        width={small ? 22 : 26}
        height={small ? 15 : 18}
        viewBox="0 0 26 18"
        fill="none"
        stroke="#E11D2E"
        strokeWidth="2.5"
        strokeLinecap="round"
        aria-hidden
        className={small ? "ml-1" : "ml-1.5"}
      >
        <path d="M13 16C8 16 2 12 2 7a4 4 0 0 1 8 0c0 3-2 5-5 5" />
        <path d="M13 16c5 0 11-4 11-9a4 4 0 0 0-8 0c0 3 2 5 5 5" />
      </svg>
      <span
        className={`${small ? "text-[22px]" : "text-[26px]"} font-bold tracking-tight text-black`}
      >
        Surpriselly
      </span>
    </Link>
  );
}

export default function Header({ city = "Jhansi" }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const {
    categories,
    subcategories,
    attributes,
    collections,
    cartCount,
    wishlistCount,
    openCart,
  } = useCatalog();

  const hamperCategory = categories.find(
    (category) => category.id === "gift-hampers",
  );
  const corporateCategory = categories.find(
    (category) => category.id === "corporate-gifts",
  );

  /* Category row: your original links, plus "All Products" */
  const navItems: NavItem[] = [
    {
      label: "All Products",
      href: "/products",
      children: categories
        .filter(
          (category) =>
            "showInProductFilters" in category && category.showInProductFilters,
        )
        .map((category) => ({
          label: category.label,
          href: category.href,
        })),
    },
    ...(hamperCategory
      ? [
          {
            label: hamperCategory.label,
            href: hamperCategory.href,
            children: subcategories
              .filter(
                (subcategory) => subcategory.categoryId === hamperCategory.id,
              )
              .map((subcategory) => ({
                label: subcategory.label,
                href: subcategory.href,
              })),
          },
        ]
      : []),
    {
      label: "Occasions",
      href: "/occasions",
      children: attributes.occasion.values.map((occasion) => ({
        label: occasion.label,
        href: occasion.href,
      })),
    },
    {
      label: "Collections",
      href: "/products",
      children: [
        { label: "Trending Gifts", href: collections.trending.href },
        { label: "Bestsellers", href: collections.bestseller.href },
        {
          label: "Almost Sold Out",
          href: `${collections.bestseller.href}?filter=almost-sold-out`,
        },
        { label: "Gift Shop Essentials", href: collections.essentials.href },
      ],
    },
    ...(corporateCategory
      ? [{ label: corporateCategory.label, href: corporateCategory.href }]
      : []),
    { label: "Store", href: "/store" },
    { label: "Become a Seller", href: "/become-a-seller" },
  ];

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(
      trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products",
    );
  };

  const cartButton = (
    <button
      type="button"
      onClick={openCart}
      aria-label="Cart"
      className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition-colors hover:border-purple-900 hover:text-purple-900 md:h-11 md:w-11"
    >
      <ShoppingBag size={20} strokeWidth={1.75} />
      {cartCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-purple-900 px-1 text-[11px] font-semibold text-white">
          {cartCount}
        </span>
      )}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-neutral-100 bg-white">
      {/* Desktop: logo, search, actions on top. Categories below */}
      <div className="hidden md:block">
        <nav className="mx-auto flex h-[72px] max-w-[95vw] items-center gap-6 px-6 lg:gap-10 lg:px-10">
          <div className="shrink-0">
            <Logo />
          </div>

          <form
            onSubmit={handleSearch}
            role="search"
            className="mx-auto min-w-0 max-w-[560px] flex-1"
          >
            <div className="flex items-center gap-3 rounded-full border border-neutral-200 bg-neutral-50 px-5 py-3 transition-colors focus-within:border-purple-900 focus-within:bg-white">
              <Search size={18} className="shrink-0 text-neutral-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search flowers, gifts, hampers, brands..."
                aria-label="Search gifts"
                className="w-full bg-transparent text-[15px] text-neutral-900 outline-none placeholder:text-neutral-400"
              />
            </div>
          </form>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              aria-label={`Delivering to ${city}`}
              className="flex items-center gap-2 rounded-full border border-neutral-200 py-1.5 pl-2 pr-3 text-left transition-colors hover:border-purple-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-50 text-purple-900">
                <MapPin size={16} strokeWidth={2} />
              </span>
              <span className="hidden leading-tight lg:block">
                <span className="block text-[10px] font-normal uppercase tracking-wide text-neutral-500">
                  Deliver to
                </span>
                <span className="block text-sm font-medium text-neutral-900">
                  {city}
                </span>
              </span>
              <span className="text-sm font-medium text-neutral-900 lg:hidden">
                {city}
              </span>
            </button>

            <Link
              href="/account"
              aria-label="Account"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition-colors hover:border-purple-900 hover:text-purple-900"
            >
              <User size={20} strokeWidth={1.75} />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition-colors hover:border-purple-900 hover:text-purple-900"
            >
              <Heart size={20} strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-medium text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {cartButton}
          </div>
        </nav>

        {/* Category row with hover dropdowns */}
        <nav aria-label="Categories" className="border-t border-neutral-100">
          <ul className="mx-auto flex h-11 max-w-[95vw] items-center justify-center gap-8 px-6 lg:px-10">
            {navItems.map((item) => {
              const hasChildren = !!item.children?.length;

              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="flex h-11 items-center gap-1 text-sm font-normal text-neutral-600 transition-colors group-hover:text-neutral-900 group-focus-within:text-neutral-900"
                  >
                    {item.label}
                    {hasChildren && (
                      <ChevronDown
                        size={14}
                        className="transition-transform group-hover:rotate-180"
                      />
                    )}
                  </Link>

                  {hasChildren && (
                    <div
                      // Fills top to bottom, then a new column after MAX_ROWS links
                      style={{
                        gridTemplateRows: `repeat(${Math.min(
                          item.children!.length,
                          MAX_ROWS,
                        )}, auto)`,
                      }}
                      className="invisible absolute left-1/2 top-full z-50 grid w-max max-w-[90vw] -translate-x-1/2 grid-flow-col gap-x-4 rounded-xl border border-neutral-200 bg-white p-2 opacity-0 shadow-lg transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
                    >
                      {item.children!.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block min-w-[180px] whitespace-nowrap rounded-lg px-4 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-purple-900"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Mobile Navbar: Logo + Bag + Profile on top, Searchbar strip below */}
      <div className="md:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Logo small />

          <div className="flex items-center gap-4">
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-900"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-medium text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            {cartButton}
            <Link
              href="/account"
              aria-label="Account"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-900"
            >
              <User size={20} />
            </Link>
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="border-t border-neutral-100 bg-white px-4 py-2"
        >
          <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-2 focus-within:border-purple-900 focus-within:bg-white">
            <Search size={16} className="shrink-0 text-neutral-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gifts, hampers, cakes..."
              aria-label="Search gifts"
              className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
            />
          </div>
        </form>
      </div>
    </header>
  );
}
