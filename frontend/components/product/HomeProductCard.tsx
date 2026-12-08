"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import {
  CalendarDays,
  Check,
  Crown,
  Flame,
  Heart,
  Info,
  Plus,
  ShoppingBag,
  Timer,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { Product } from "@/features/products/services/products";
import { useCatalog } from "@/features/products/components/CatalogProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const discountPercent = (price: number, original: number) =>
  original > price ? Math.round(((original - price) / original) * 100) : 0;

/* ---------- Button style presets ---------- */

const buttonVariants = {
  shop: {
    idle: "border-purple-900 bg-purple-900 text-white hover:cursor-pointer hover:bg-white hover:text-purple-900",
    added: "border-emerald-600 bg-emerald-600 text-white hover:cursor-pointer",
  },
  outline: {
    idle: "border-purple-900 bg-transparent text-purple-900 hover:bg-purple-900 hover:text-white",
    added: "border-emerald-600 bg-emerald-600 text-white",
  },
  solid: {
    idle: "border-purple-900 bg-purple-900 text-white hover:bg-purple-800",
    added: "border-emerald-600 bg-emerald-600 text-white",
  },
  danger: {
    idle: "border-[#fa5a45] bg-[#fa5a45] text-white hover:bg-[#e8452f]",
    added: "border-emerald-600 bg-emerald-600 text-white",
  },
};

const buttonShapes = {
  pill: "rounded-full",
  rounded: "rounded-lg",
  square: "rounded-none",
};

/* ---------- Types ---------- */

export type CardElements = {
  badge: boolean;
  wishlist: boolean;
  imageFade: boolean;
  items: boolean;
  price: boolean;
  originalPrice: boolean;
  discount: boolean;
  stockBar: boolean;
  stockText: boolean;
  delivery: boolean;
  deliveryInfo: boolean;
  divider: boolean;
  addButton: boolean;
};

export type HomeProductCardProps = {
  product: Product;

  /** Card structure. Default: "lowStock" if stockLeft is passed, else "standard" */
  variant?: "standard" | "lowStock";
  /** Turn any element on or off. Whatever you skip follows the variant default */
  show?: Partial<CardElements>;

  badgeMode?: "collection" | "delivery" | "lowStock" | "trending";
  /** Your own badge content, replaces the built-in badge */
  badge?: ReactNode;
  /** Extra classes for the custom badge, e.g. a green colour. Use "!" to override the white background */
  badgeClassName?: string;
  /** Centered note above the button (replaces the delivery block), e.g. "Get it today" */
  deliveryNote?: ReactNode;

  /** Any CSS colour: "#e8f5e9", "rgb(...)", "var(--x)" */
  bgColor?: string;
  borderColor?: string;
  /** Extra classes for the outer card */
  className?: string;

  addButton?: "plus" | "cart";
  /** Icon for the round "plus" button. Default: Plus */
  buttonIcon?: ReactNode;
  buttonVariant?: keyof typeof buttonVariants;
  buttonShape?: keyof typeof buttonShapes;
  /** Replaces the preset colour classes */
  buttonColors?: { idle?: string; added?: string };
  /** Text for the "cart" button */
  buttonLabel?: ReactNode;
  addedLabel?: ReactNode;

  stockLeft?: number;
  /** The stock bar fills against this number */
  stockThreshold?: number;
};

export default function HomeProductCard({
  product,
  variant,
  show,
  badgeMode,
  badge,
  badgeClassName = "text-neutral-900",
  deliveryNote,
  bgColor,
  borderColor,
  className = "",
  addButton = "cart",
  buttonIcon = <Plus size={18} strokeWidth={2} />,
  buttonVariant = "shop",
  buttonShape = "rounded",
  buttonColors,
  buttonLabel = (
    <>
      <ShoppingBag size={14} />
      Add to Cart
    </>
  ),
  addedLabel = "Added",
  stockLeft,
  stockThreshold = 10,
}: HomeProductCardProps) {
  const { addToCart, attributes, isWishlisted, toggleWishlist } = useCatalog();
  const liked = isWishlisted(product.id);
  const [added, setAdded] = useState(false);

  // Must match the detail page, which looks products up by `id`
  const productHref = `/products/${product.id}`;

  const off = discountPercent(product.price, product.originalPrice);
  const delivery = attributes.delivery.values.find((option) =>
    product.attributes.delivery?.includes(option.id),
  );
  const DeliveryIcon = delivery?.id === "same-day" ? Zap : CalendarDays;

  const handleAdd = () => {
    addToCart(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const isPlus = addButton === "plus";
  const isLowStock =
    (variant ?? (stockLeft !== undefined ? "lowStock" : "standard")) ===
    "lowStock";
  const activeBadge = badgeMode ?? (isLowStock ? "lowStock" : "collection");

  const el: CardElements = {
    badge: true,
    wishlist: true,
    imageFade: true,
    items: true,
    price: true,
    originalPrice: true,
    discount: true,
    stockBar: isLowStock,
    stockText: isLowStock,
    delivery: !isLowStock,
    deliveryInfo: isPlus,
    divider: !isLowStock,
    addButton: true,
    ...show,
  };

  const cardColor = isLowStock
    ? "border-[#ffd0c9] bg-[#ffece9] hover:border-[#fdb5aa]"
    : "border-rose-200/60 bg-rose-50 hover:border-rose-200";

  const badgeBase =
    "max-md:!hidden absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium backdrop-blur sm:left-3 sm:top-3 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs";
    
  const renderBadge = () => {
    if (badge !== undefined) {
      return (
        <span className={`${badgeBase} pointer-events-none ${badgeClassName}`}>
          {badge}
        </span>
      );
    }

    if (activeBadge === "trending") {
      return (
        <span className={`${badgeBase} pointer-events-none text-purple-900`}>
          <TrendingUp size={12} strokeWidth={1.75} />
          Trending
        </span>
      );
    }

    if (activeBadge === "lowStock") {
      return (
        <span
          className={`${badgeBase} pointer-events-none whitespace-nowrap text-red-600`}
        >
          <Flame size={13} className="fill-red-500 text-red-500" />
          Almost Sold Out
        </span>
      );
    }

    if (
      activeBadge === "collection" &&
      product.collections.includes("bestseller")
    ) {
      return (
        <span className={`${badgeBase} pointer-events-none text-purple-900`}>
          <Crown size={12} strokeWidth={1.75} />
          Bestseller
        </span>
      );
    }

    if (activeBadge === "delivery" && delivery) {
      return (
        <span className={`${badgeBase} pointer-events-none text-orange-900`}>
          <DeliveryIcon
            size={12}
            strokeWidth={1.75}
            className={
              delivery.id === "same-day"
                ? "fill-orange-500 text-orange-500"
                : "text-orange-500"
            }
          />
          {delivery.label}
        </span>
      );
    }

    return null;
  };

  const hasStockCount = stockLeft !== undefined;
  const showStockBar = el.stockBar && hasStockCount;
  const showStockText = el.stockText && hasStockCount;

  const buttonColor = added
    ? (buttonColors?.added ?? buttonVariants[buttonVariant].added)
    : (buttonColors?.idle ?? buttonVariants[buttonVariant].idle);
  const buttonBase = `border transition-all duration-200 active:scale-95 ${buttonShapes[buttonShape]} ${buttonColor}`;

  return (
    <div
      className={`${poppins.className} group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.15)] ${cardColor} ${className}`}
      style={{ backgroundColor: bgColor, borderColor }}
    >
      {/* Image */}
      <div className="relative aspect-[16/15] md:aspect-[4/3] w-full overflow-hidden">
        <Link
          href={productHref}
          aria-label={product.name}
          className="absolute inset-0 block"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {el.imageFade && (
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t to-transparent sm:h-20 ${
              isLowStock
                ? "from-[#ffece9] via-[#ffece9]/60"
                : "from-rose-50 via-rose-50/60"
            }`}
            // The fade has to match a custom background colour
            style={
              bgColor
                ? {
                    backgroundImage: `linear-gradient(to top, ${bgColor}, color-mix(in srgb, ${bgColor} 60%, transparent), transparent)`,
                  }
                : undefined
            }
          />
        )}

        {el.badge && renderBadge()}

        {el.wishlist && (
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={liked}
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-all duration-200 hover:scale-110 hover:bg-white active:scale-95 sm:right-3 sm:top-3 sm:h-9 sm:w-9"
          >
            <Heart
              size={16}
              strokeWidth={1.75}
              className={`transition-colors duration-200 ${
                liked ? "fill-red-500 text-red-500" : "text-neutral-700"
              }`}
            />
          </button>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-0 sm:px-4 sm:pb-4">
        <Link href={productHref}>
          <h3 className="line-clamp-1 text-sm font-medium leading-snug tracking-tight text-neutral-900 transition-colors duration-200 hover:text-purple-800 sm:text-base">
            {product.name}
          </h3>
        </Link>
        {el.items && (
          <p className="mt-1 truncate text-xs font-light text-neutral-500">
            {product.items.join(" • ")}
          </p>
        )}

        {el.price && (
          <div className="mt-1 flex flex-nowrap items-center gap-x-2 gap-y-1 sm:mt-3 sm:gap-x-3">
            <span className="text-sm font-medium text-purple-950 sm:text-lg">
              {formatPrice(product.price)}
            </span>
            {off > 0 && el.originalPrice && (
              <span className="text-xs font-light text-neutral-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {off > 0 && el.discount && (
              <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-purple-700 sm:text-xs">
                {off}% off
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-2 sm:pt-4">
          {(showStockBar || showStockText) && (
            <div className="mb-3">
              {showStockBar && (
                <div
                  aria-hidden="true"
                  className="h-1 w-full overflow-hidden rounded-full bg-[#fa5a45]/10"
                >
                  <div
                    className="h-full rounded-full bg-[#fa5a45]"
                    style={{
                      width: `${Math.min(100, (stockLeft / stockThreshold) * 100)}%`,
                    }}
                  />
                </div>
              )}
              {showStockText && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600 sm:text-sm">
                  <Timer size={15} className="shrink-0" />
                  Only {stockLeft} left in stock!
                </p>
              )}
            </div>
          )}

          {(el.delivery || el.addButton || deliveryNote) && (
            <div
              className={`${el.divider ? "border-t border-rose-200 pt-3 sm:pt-4" : ""} ${
                isPlus
                  ? "flex items-center justify-between gap-2"
                  : "flex flex-col gap-3"
              }`}
            >
              {deliveryNote && (
                <div className="flex w-full">{deliveryNote}</div>
              )}

              {el.delivery && !deliveryNote && (
                <div className="flex min-w-0 items-center gap-2">
                  <CalendarDays
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-neutral-600"
                  />
                  <div className="leading-tight">
                    <p className="text-[10px] font-light text-neutral-500 sm:text-xs">
                      Earliest Delivery
                    </p>
                    <p className="text-xs font-medium text-neutral-900 sm:text-sm">
                      {product.deliveryLabel}
                    </p>
                  </div>
                  {el.deliveryInfo && (
                    <span
                      title="Delivery date depends on your pincode and stock"
                      className="hidden xl:inline"
                    >
                      <Info size={14} className="text-neutral-400" />
                    </span>
                  )}
                </div>
              )}

              {el.addButton &&
                (isPlus ? (
                  <button
                    type="button"
                    onClick={handleAdd}
                    aria-label={added ? "Added to cart" : "Add to cart"}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center sm:h-9 sm:w-9 ${buttonBase}`}
                  >
                    {added ? <Check size={16} strokeWidth={2} /> : buttonIcon}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`inline-flex w-full items-center justify-center gap-1.5 px-4 py-2 text-xs font-normal sm:text-sm ${buttonBase}`}
                  >
                    {added ? (
                      <>
                        <Check size={14} />
                        {addedLabel}
                      </>
                    ) : (
                      buttonLabel
                    )}
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
