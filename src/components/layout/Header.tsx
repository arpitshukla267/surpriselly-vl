"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, Search, ShoppingBag, User } from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Gift Hampers",
    href: "/gift-hampers",
    children: [
      { label: "Chocolate Hampers", href: "/gift-hampers/chocolate" },
      { label: "Dry Fruit Hampers", href: "/gift-hampers/dry-fruits" },
      { label: "Self Care Hampers", href: "/gift-hampers/self-care" },
    ],
  },
  {
    label: "Occasions",
    href: "/occasions",
    children: [
      { label: "Birthday", href: "/occasions/birthday" },
      { label: "Anniversary", href: "/occasions/anniversary" },
      { label: "Wedding", href: "/occasions/wedding" },
    ],
  },
  { label: "Corporate Gifting", href: "/corporate-gifting" },
  { label: "Become a Seller", href: "/become-a-seller" },
];

type HeaderProps = {
  city?: string;
  cartCount?: number;
};

export default function Header({
  city = "Jhansi",
  cartCount = 2,
}: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex h-20 max-w-[85vw] items-center justify-between px-6 lg:px-10">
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
        <ul className="hidden items-center gap-10 md:flex">
          {NAV_ITEMS.map((item) => (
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

          <button type="button" aria-label="Search">
            <Search size={22} />
          </button>

          <Link href="/cart" aria-label="Cart" className="relative">
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[11px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <Link href="/account" aria-label="Account">
            <User size={24} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
