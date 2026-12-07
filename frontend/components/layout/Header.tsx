"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, MapPin, Search, ShoppingBag, User } from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

type HeaderProps = {
  city?: string;
};

export default function Header({ city = "Jhansi" }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const { categories, subcategories, attributes, cartCount, openCart } =
    useCatalog();
  const hamperCategory = categories.find(
    (category) => category.id === "gift-hampers",
  );
  const corporateCategory = categories.find(
    (category) => category.id === "corporate-gifts",
  );
  const navItems: NavItem[] = [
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
    ...(corporateCategory
      ? [{ label: corporateCategory.label, href: corporateCategory.href }]
      : []),
    { label: "Store", href: "/store" },
    { label: "Become a Seller", href: "/become-a-seller" },
  ];

  const handleMobileSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(
      trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products",
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-neutral-100 bg-white">
      {/* Desktop Navbar (unchanged) */}
      <nav className="mx-auto hidden h-20 max-w-[85vw] items-center justify-between px-6 md:flex lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-start leading-none">
          <svg
            width="26"
            height="18"
            viewBox="0 0 26 18"
            fill="none"
            stroke="#E11D2E"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden
            className="ml-1.5"
          >
            <path d="M13 16C8 16 2 12 2 7a4 4 0 0 1 8 0c0 3-2 5-5 5" />
            <path d="M13 16c5 0 11-4 11-9a4 4 0 0 0-8 0c0 3 2 5 5 5" />
          </svg>
          <span className="text-[26px] font-bold tracking-tight text-black">
            Surpriselly
          </span>
        </Link>

        {/* Center links */}
        <ul className="flex items-center gap-10">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1.5 py-2 text-[15px] font-medium text-neutral-900 transition-colors hover:text-red-600"
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      openMenu === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </Link>

              {item.children && openMenu === item.label && (
                <div className="absolute left-0 top-full z-50 min-w-[200px] rounded-lg border border-neutral-200 bg-white py-2 shadow-lg">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-red-600"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            className="flex items-center gap-1.5 text-[15px] font-medium text-neutral-900"
          >
            <MapPin size={18} fill="currentColor" />
            <span>{city}</span>
            <ChevronDown size={16} />
          </button>

          <Link href="/products" aria-label="Search products">
            <Search size={22} />
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Cart"
            className="relative cursor-pointer"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <Link href="/account" aria-label="Account">
            <User size={24} />
          </Link>
        </div>
      </nav>

      {/* Mobile Navbar: Logo + Profile icon on top, Searchbar strip below */}
      <div className="md:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="flex flex-col items-start leading-none">
            <svg
              width="22"
              height="15"
              viewBox="0 0 26 18"
              fill="none"
              stroke="#E11D2E"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden
              className="ml-1"
            >
              <path d="M13 16C8 16 2 12 2 7a4 4 0 0 1 8 0c0 3-2 5-5 5" />
              <path d="M13 16c5 0 11-4 11-9a4 4 0 0 0-8 0c0 3 2 5 5 5" />
            </svg>
            <span className="text-[22px] font-bold tracking-tight text-black">
              Surpriselly
            </span>
          </Link>

          <Link
            href="/account"
            aria-label="Account"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-900"
          >
            <User size={20} />
          </Link>
        </div>

        {/* Searchbar strip below */}
        <form
          onSubmit={handleMobileSearch}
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
              className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 outline-none"
            />
          </div>
        </form>
      </div>
    </header>
  );
}
