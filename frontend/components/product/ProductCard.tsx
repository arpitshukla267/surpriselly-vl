"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

export type Product = {
  id: string;
  name: string;
  href: string;
  images: string[]; // 1 or more, shows dots when more than 1
  price: number;
  mrp?: number;
  badge?: string; // e.g. "Just Launched"
};

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart?: (productId: string) => void;
}) {
  const { id, name, href, images, price, mrp, badge } = product;
  const { addToCart } = useCatalog();
  const [idx, setIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const off = mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(id);
    } else {
      addToCart(id);
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md">
      <Link href={href} className="block">
        <div
          className="relative aspect-[5/6] bg-neutral-100"
          onMouseLeave={() => setIdx(0)}
        >
          <Image
            src={images[idx] ?? "/hero.png"}
            alt={name}
            fill
            sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, 50vw"
            className="object-cover"
          />
          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Image ${i + 1}`}
                  onMouseEnter={() => setIdx(i)}
                  onClick={(e) => {
                    e.preventDefault();
                    setIdx(i);
                  }}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    i === idx ? "bg-neutral-900" : "bg-white/70"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-4 py-3">
        <Link href={href} className="block">
          <h3 className="truncate text-[15px] font-medium text-neutral-900 hover:text-purple-800">
            {name}
          </h3>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-base font-semibold text-neutral-900">
              {inr(price)}
            </span>
            {off > 0 && (
              <>
                <span className="text-xs text-neutral-400 line-through">
                  {inr(mrp!)}
                </span>
                <span className="text-xs font-semibold text-green-600">
                  {off}% OFF
                </span>
              </>
            )}
          </div>
          {badge && (
            <span className="mt-2 inline-block rounded bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
              {badge}
            </span>
          )}
        </Link>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
              added
                ? "bg-emerald-600 text-white"
                : "border border-purple-800 bg-white text-purple-800 hover:bg-purple-800 hover:text-white"
            }`}
          >
            {added ? (
              <>
                <Check size={14} />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
