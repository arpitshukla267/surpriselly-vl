"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/features/products/services/products";
import { useCatalog } from "@/features/products/components/CatalogProvider";

export default function SimilarProductCard({ product }: { product: Product }) {
  const { addToCart } = useCatalog();
  const [added, setAdded] = useState(false);

  const off =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  const handleAddToCart = () => {
    addToCart(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md">
      <Link href={product.href} className="block">
        <div className="relative aspect-square bg-rose-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3">
        <Link href={product.href}>
          <h3 className="line-clamp-1 text-sm font-medium text-neutral-950 hover:text-purple-800">
            {product.name}
          </h3>
        </Link>

        <p className="mt-0.5 line-clamp-1 text-xs text-neutral-600">
          {product.subtitle || `Includes ${product.items.join(", ")}.`}
        </p>

        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-700">
          <Star size={11} className="fill-amber-500 text-amber-500" />
          <span>{product.rating}</span>
          <span className="h-3 w-px bg-neutral-300" />
          <span className="text-neutral-500">
            {product.reviews.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-sm font-semibold text-neutral-950">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {off > 0 && (
            <>
              <span className="text-[11px] text-neutral-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-[11px] font-semibold text-emerald-700">
                {off}% OFF
              </span>
            </>
          )}
        </div>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700 focus-visible:ring-offset-2 ${
              added
                ? "bg-emerald-600 text-white"
                : "border border-purple-800 text-purple-800 hover:bg-purple-800 hover:text-white"
            }`}
          >
            {added ? (
              <>
                <Check size={14} />
                Added
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                Add To Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
