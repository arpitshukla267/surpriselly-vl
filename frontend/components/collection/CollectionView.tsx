"use client";

import Link from "next/link";
import ProductListing from "@/components/product/ProductListing";
import {
  PRODUCT_COLLECTIONS,
  type ProductCollectionId,
} from "@/features/products/services/attributes";

type CollectionViewProps = {
  collectionId?: ProductCollectionId;
  lowStockOnly?: boolean;
};

export default function CollectionView({
  collectionId,
  lowStockOnly = false,
}: CollectionViewProps) {
  const activeCollection = collectionId
    ? PRODUCT_COLLECTIONS[collectionId]
    : null;

  const title = lowStockOnly
    ? "Almost Sold Out"
    : activeCollection?.label ?? "All Collections";

  const description = lowStockOnly
    ? "Popular low-stock gifts — grab them before they are gone."
    : activeCollection?.description ??
      "Explore our curated gift collections for every celebration.";

  return (
    <div className="w-full">
      {/* Common Collection Switcher Bar */}
      <div className="border-b border-neutral-200 bg-white px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-[1536px] items-center gap-2 overflow-x-auto [scrollbar-width:none]">
          <Link
            href="/collections"
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              !collectionId && !lowStockOnly
                ? "bg-purple-900 text-white"
                : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            All Collections
          </Link>
          {(
            Object.entries(PRODUCT_COLLECTIONS) as [
              ProductCollectionId,
              (typeof PRODUCT_COLLECTIONS)[ProductCollectionId],
            ][]
          ).map(([id, item]) => {
            const isActive = collectionId === id && !lowStockOnly;
            return (
              <Link
                key={id}
                href={item.href}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-purple-900 text-white"
                    : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      <ProductListing
        title={title}
        description={description}
        initialCollectionId={collectionId}
        lowStockOnly={lowStockOnly}
      />
    </div>
  );
}
