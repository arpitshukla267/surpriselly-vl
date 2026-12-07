"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gift, Heart, Home, ShoppingBag, Store } from "lucide-react";

const BOTTOM_NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Store", href: "/store", icon: Store },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Products", href: "/products", icon: ShoppingBag },
  { label: "Occasion", href: "/occasions", icon: Gift },
] as const;

export default function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 h-16 border-t border-neutral-200 bg-white md:hidden"
    >
      <ul className="grid h-full grid-cols-5">
        {BOTTOM_NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <li key={href} className="h-full">
              <Link
                href={href}
                className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-purple-900"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.25 : 1.75}
                  className={isActive ? "text-purple-900" : ""}
                />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
