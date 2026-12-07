"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import SimilarProductCard from "@/components/product/SimilarProductCard";
import { useCatalog } from "@/features/products/components/CatalogProvider";
import type { CategoryId } from "@/features/products/services/categories";

type EndlessRecommendationsProps = {
  currentProductId: string;
  categoryId: CategoryId;
};

const INITIAL_COUNT = 12;
const BATCH_SIZE = 12;

export default function EndlessRecommendations({
  currentProductId,
  categoryId,
}: EndlessRecommendationsProps) {
  const { products } = useCatalog();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Order products with same-category items first, then all other catalog products
  const orderedPool = useMemo(() => {
    const others = products.filter((p) => p.id !== currentProductId);
    const sameCategory = others.filter(
      (p) =>
        p.categoryId === categoryId ||
        p.additionalCategoryIds?.includes(categoryId),
    );
    const remaining = others.filter(
      (p) =>
        p.categoryId !== categoryId &&
        !p.additionalCategoryIds?.includes(categoryId),
    );
    return [...sameCategory, ...remaining];
  }, [categoryId, currentProductId, products]);

  // Endless list cycling through orderedPool as user scrolls
  const visibleProducts = useMemo(() => {
    if (orderedPool.length === 0) return [];
    const items = [];
    for (let i = 0; i < visibleCount; i += 1) {
      const product = orderedPool[i % orderedPool.length];
      items.push({
        key: `${product.id}-${i}`,
        product,
      });
    }
    return items;
  }, [orderedPool, visibleCount]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || orderedPool.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => prev + BATCH_SIZE);
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [orderedPool.length]);

  if (orderedPool.length === 0) return null;

  return (
    <section className="mt-14 max-w-[95vw] mx-auto">
      <h2 className="text-2xl font-semibold text-neutral-950">
        You May Also Like
      </h2>

      <ul className=" mt-6 grid grid-cols-2 gap-x-1 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5 2xl:grid-cols-6">
        {visibleProducts.map(({ key, product }) => (
          <li key={key} className="min-w-0">
            <SimilarProductCard product={product} />
          </li>
        ))}
      </ul>

      <div
        ref={sentinelRef}
        className="mt-8 flex items-center justify-center py-4 text-xs text-neutral-500"
      >
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-purple-800" />
        Loading more gifts...
      </div>
    </section>
  );
}
