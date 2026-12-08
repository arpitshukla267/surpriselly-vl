"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, Check, SlidersHorizontal, X } from "lucide-react";
import FilterSidebar, {
  type FilterSection,
} from "@/components/product/FilterSidebar";
import SubcategoryStrip, {
  type Subcategory,
} from "@/components/product/SubcategoryStrip";
import ProductCard, {
  type Product as CardProduct,
} from "@/components/product/ProductCard";
import {
  PRODUCT_ATTRIBUTES,
  SORT_OPTIONS,
  type ProductAttributeId,
  type ProductCollectionId,
} from "@/features/products/services/attributes";
import type { CategoryId } from "@/features/products/services/categories";
import type { SubcategoryId } from "@/features/products/services/subcategories";
import { useCatalog } from "@/features/products/components/CatalogProvider";

export type ProductListingProps = {
  title: string;
  description?: string;
  /** Locked category from route (e.g. /corporate-gifts or /cakes/fruit) */
  lockedCategoryId?: CategoryId;
  /** Locked subcategory from route (e.g. /cakes/fruit) */
  lockedSubcategoryId?: SubcategoryId | string;
  /** Locked occasion from route (e.g. /occasions/birthday) */
  lockedOccasionId?: string;
  /** Show occasions in SubcategoryStrip instead of categories */
  showOccasionStrip?: boolean;
  /** Locked vendor brand from store route (e.g. /store/sweet-tooth) */
  lockedVendorBrand?: string;
  /** Show only low-stock products */
  lowStockOnly?: boolean;
  /** Initial category filter when not locked */
  initialCategoryId?: CategoryId;
  /** Initial subcategory filter when not locked */
  initialSubcategoryId?: SubcategoryId;
  /** Initial attribute filters */
  initialAttributes?: Partial<Record<ProductAttributeId, string>>;
  /** Optional collection filter (e.g. bestseller, trending) */
  initialCollectionId?: ProductCollectionId;
  /** Optional search query */
  initialQuery?: string;
  /** Optional max price filter (e.g. from Shop by Budget) */
  initialMaxPrice?: number;
};

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

const PRICE_MIN = 0;
const PRICE_MAX = 5000;
const HISTOGRAM_BUCKETS = 7;
const FALLBACK_IMAGE = "/images/products/hamper.webp";

export default function ProductListing({
  title,
  description,
  initialCategoryId,
  initialSubcategoryId,
  lockedCategoryId,
  lockedSubcategoryId,
  lockedOccasionId,
  showOccasionStrip = false,
  lockedVendorBrand,
  lowStockOnly = false,
  initialAttributes = {},
  initialCollectionId,
  initialQuery = "",
  initialMaxPrice,
}: ProductListingProps) {
  const {
    products,
    categories,
    subcategories,
    occasions,
    attributes,
    addToCart,
  } = useCatalog();

  const effectiveLockedCategory = lockedCategoryId ?? initialCategoryId;
  const effectiveLockedSubcategory =
    lockedSubcategoryId ?? initialSubcategoryId;

  const [selected, setSelected] = useState<Record<string, string[]>>(() => {
    const init: Record<string, string[]> = {};
    for (const [key, val] of Object.entries(initialAttributes)) {
      if (val) init[key] = [val];
    }
    if (lockedOccasionId) {
      init.occasion = [lockedOccasionId];
    }
    return init;
  });

  const [price, setPrice] = useState<[number, number]>([
    PRICE_MIN,
    initialMaxPrice !== undefined && initialMaxPrice > PRICE_MIN
      ? Math.min(initialMaxPrice, PRICE_MAX)
      : PRICE_MAX,
  ]);
  const [sortBy, setSortBy] = useState<SortValue>("popular");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);

  // Interactive category/subcategory selection for strip cards (keeps all strip cards visible)
  const [stripCategoryId, setStripCategoryId] = useState<CategoryId | null>(
    null,
  );
  const [stripSubcategoryId, setStripSubcategoryId] = useState<string | null>(
    null,
  );
  const [stripOccasionId, setStripOccasionId] = useState<string | null>(null);

  const toggle = (sectionId: string, value: string) => {
    setSelected((prev) => {
      const current = prev[sectionId] ?? [];
      return {
        ...prev,
        [sectionId]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      };
    });
  };

  const clearFilters = () => {
    setSelected(lockedOccasionId ? { occasion: [lockedOccasionId] } : {});
    setPrice([PRICE_MIN, PRICE_MAX]);
    setStripCategoryId(null);
    setStripSubcategoryId(null);
    setStripOccasionId(null);
  };

  // Base products matching route-level constraints
  const baseProducts = useMemo(() => {
    const search = initialQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (lockedVendorBrand && product.brand !== lockedVendorBrand) {
        return false;
      }
      if (
        initialCollectionId &&
        !product.collections.includes(initialCollectionId)
      ) {
        return false;
      }
      if (
        lowStockOnly &&
        (product.stock === undefined || product.stock <= 0 || product.stock > 10)
      ) {
        return false;
      }
      if (
        effectiveLockedCategory &&
        product.categoryId !== effectiveLockedCategory &&
        !product.additionalCategoryIds?.includes(effectiveLockedCategory)
      ) {
        return false;
      }
      if (effectiveLockedSubcategory) {
        const matchesSubId = product.subcategoryId === effectiveLockedSubcategory;
        const matchesOccasion = product.attributes.occasion?.includes(
          effectiveLockedSubcategory as never,
        );
        const matchesQueryTerm =
          product.name
            .toLowerCase()
            .includes(effectiveLockedSubcategory.toLowerCase()) ||
          product.items.some((item) =>
            item
              .toLowerCase()
              .includes(effectiveLockedSubcategory.toLowerCase()),
          );
        if (!matchesSubId && !matchesOccasion && !matchesQueryTerm) {
          return false;
        }
      }
      if (
        lockedOccasionId &&
        !product.attributes.occasion?.includes(lockedOccasionId as never)
      ) {
        return false;
      }
      if (search) {
        const matchesSearch =
          product.name.toLowerCase().includes(search) ||
          product.subtitle.toLowerCase().includes(search) ||
          product.brand.toLowerCase().includes(search) ||
          product.items.some((item) => item.toLowerCase().includes(search));
        if (!matchesSearch) return false;
      }
      return true;
    });
  }, [
    effectiveLockedCategory,
    effectiveLockedSubcategory,
    initialCollectionId,
    initialQuery,
    lockedOccasionId,
    lockedVendorBrand,
    lowStockOnly,
    products,
  ]);

  // Vendor's own categories derived from baseProducts
  const vendorCategories = useMemo(() => {
    if (!lockedVendorBrand) return [];
    const catIds = new Set<CategoryId>();
    for (const p of baseProducts) {
      catIds.add(p.categoryId);
      p.additionalCategoryIds?.forEach((id) => catIds.add(id));
    }
    return categories.filter((c) => catIds.has(c.id));
  }, [baseProducts, categories, lockedVendorBrand]);

  // Apply sidebar checkbox, vendor strip & price filters + sorting
  const filteredProducts = useMemo(() => {
    const [minPrice, maxPrice] = price;
    const list = baseProducts.filter((product) => {
      if (product.price < minPrice || product.price > maxPrice) {
        return false;
      }

      if (
        stripCategoryId &&
        product.categoryId !== stripCategoryId &&
        !product.additionalCategoryIds?.includes(stripCategoryId)
      ) {
        return false;
      }

      if (stripSubcategoryId && product.subcategoryId !== stripSubcategoryId) {
        return false;
      }

      if (
        stripOccasionId &&
        !product.attributes.occasion?.includes(stripOccasionId as never)
      ) {
        return false;
      }

      const selectedCats = selected.category ?? [];
      if (
        selectedCats.length > 0 &&
        !selectedCats.includes(product.categoryId) &&
        !product.additionalCategoryIds?.some((id) => selectedCats.includes(id))
      ) {
        return false;
      }

      const selectedSubs = selected.subcategory ?? [];
      if (
        selectedSubs.length > 0 &&
        (!product.subcategoryId || !selectedSubs.includes(product.subcategoryId))
      ) {
        return false;
      }

      for (const attrId of Object.keys(
        PRODUCT_ATTRIBUTES,
      ) as ProductAttributeId[]) {
        const chosen = selected[attrId] ?? [];
        if (chosen.length > 0) {
          const prodVals = product.attributes[attrId] ?? [];
          if (!chosen.some((val) => prodVals.includes(val as never))) {
            return false;
          }
        }
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [
    baseProducts,
    price,
    selected,
    sortBy,
    stripCategoryId,
    stripOccasionId,
    stripSubcategoryId,
  ]);

  // Histogram based on baseProducts
  const histogram = useMemo(() => {
    const buckets = Array<number>(HISTOGRAM_BUCKETS).fill(0);
    const step = (PRICE_MAX - PRICE_MIN) / HISTOGRAM_BUCKETS;
    for (const p of baseProducts) {
      const idx = Math.min(
        HISTOGRAM_BUCKETS - 1,
        Math.max(0, Math.floor((p.price - PRICE_MIN) / step)),
      );
      buckets[idx] += 1;
    }
    return buckets;
  }, [baseProducts]);

  // Build FilterSidebar sections
  const sections: FilterSection[] = useMemo(() => {
    const activeCategoryIds = selected.category ?? [];
    const subPool = subcategories.filter((sub) => {
      if (effectiveLockedCategory) {
        return sub.categoryId === effectiveLockedCategory;
      }
      if (activeCategoryIds.length > 0) {
        return activeCategoryIds.includes(sub.categoryId);
      }
      return true;
    });

    const list: FilterSection[] = [
      {
        id: "category",
        title: "Category",
        options: categories
          .filter((c) => c.showInProductFilters)
          .map((c) => ({
            value: c.id,
            label: c.label,
            count: baseProducts.filter(
              (p) =>
                p.categoryId === c.id ||
                p.additionalCategoryIds?.includes(c.id),
            ).length,
          }))
          .filter((o) => o.count > 0),
      },
      {
        id: "subcategory",
        title: "Subcategory",
        options: subPool
          .map((s) => ({
            value: s.id,
            label: s.label,
            count: baseProducts.filter((p) => p.subcategoryId === s.id).length,
          }))
          .filter((o) => o.count > 0),
      },
    ];

    for (const [id, attr] of Object.entries(attributes)) {
      if (!attr.filterable) continue;
      if (lockedOccasionId && id === "occasion") continue;
      const options = attr.values
        .map((v) => ({
          value: v.id,
          label: v.label,
          count: baseProducts.filter((p) =>
            p.attributes[id as ProductAttributeId]?.includes(v.id as never),
          ).length,
        }))
        .filter((o) => o.count > 0);

      if (options.length > 0) {
        list.push({
          id,
          title: attr.label,
          options,
        });
      }
    }

    return list;
  }, [
    attributes,
    baseProducts,
    categories,
    effectiveLockedCategory,
    lockedOccasionId,
    selected.category,
    subcategories,
  ]);

  // Build SubcategoryStrip items (only include items with at least 1 product)
  const stripItems: Subcategory[] = useMemo(() => {
    if (lockedVendorBrand) {
      const subIds = new Set(
        baseProducts
          .filter(
            (p) =>
              !stripCategoryId ||
              p.categoryId === stripCategoryId ||
              p.additionalCategoryIds?.includes(stripCategoryId),
          )
          .map((p) => p.subcategoryId)
          .filter(Boolean),
      );
      return subcategories
        .filter((s) => subIds.has(s.id))
        .map((s) => {
          const match = baseProducts.find((p) => p.subcategoryId === s.id);
          return {
            id: s.id,
            label: s.label,
            image: match?.image ?? FALLBACK_IMAGE,
            active: stripSubcategoryId === s.id,
          };
        });
    }

    if (showOccasionStrip || lockedOccasionId) {
      const occasionSource = lockedOccasionId ? products : baseProducts;
      return occasions
        .filter((o) =>
          occasionSource.some((p) => p.attributes.occasion?.includes(o.id)),
        )
        .map((o) => {
          const match = occasionSource.find((p) =>
            p.attributes.occasion?.includes(o.id),
          );
          return {
            id: o.id,
            label: o.label,
            href: o.href,
            image: match?.image ?? FALLBACK_IMAGE,
            active: (stripOccasionId ?? lockedOccasionId) === o.id,
          };
        });
    }

    if (effectiveLockedCategory) {
      return subcategories
        .filter(
          (s) =>
            s.categoryId === effectiveLockedCategory &&
            baseProducts.some((p) => p.subcategoryId === s.id),
        )
        .map((s) => {
          const match = baseProducts.find((p) => p.subcategoryId === s.id);
          return {
            id: s.id,
            label: s.label,
            image: match?.image ?? FALLBACK_IMAGE,
            active: (stripSubcategoryId ?? effectiveLockedSubcategory) === s.id,
          };
        });
    }

    return categories
      .filter(
        (c) =>
          c.showInProductFilters &&
          baseProducts.some(
            (p) =>
              p.categoryId === c.id ||
              p.additionalCategoryIds?.includes(c.id),
          ),
      )
      .slice(0, 10)
      .map((c) => {
        const match = baseProducts.find(
          (p) =>
            p.categoryId === c.id || p.additionalCategoryIds?.includes(c.id),
        );
        return {
          id: c.id,
          label: c.label,
          image: match?.image ?? FALLBACK_IMAGE,
          active: stripCategoryId === c.id,
        };
      });
  }, [
    baseProducts,
    categories,
    effectiveLockedCategory,
    effectiveLockedSubcategory,
    lockedOccasionId,
    lockedVendorBrand,
    occasions,
    products,
    showOccasionStrip,
    stripCategoryId,
    stripOccasionId,
    stripSubcategoryId,
    subcategories,
  ]);

  const cardProducts: CardProduct[] = useMemo(
    () =>
      filteredProducts.map((p) => ({
        id: p.id,
        name: p.name,
        href: p.href,
        images: [p.image, ...(p.images ?? [])],
        price: p.price,
        mrp: p.originalPrice > p.price ? p.originalPrice : undefined,
        badge: p.collections.includes("bestseller")
          ? "Bestseller"
          : p.collections.includes("trending")
            ? "Trending"
            : undefined,
      })),
    [filteredProducts],
  );

  const activeFilterCount = useMemo(() => {
    let count = Object.values(selected).reduce(
      (sum, arr) => sum + arr.length,
      0,
    );
    if (price[0] > PRICE_MIN || price[1] < PRICE_MAX) count += 1;
    if (stripCategoryId) count += 1;
    if (stripSubcategoryId) count += 1;
    if (stripOccasionId) count += 1;
    return count;
  }, [price, selected, stripCategoryId, stripOccasionId, stripSubcategoryId]);

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? "Popular";

  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full [--navbar-h:5rem]">
      <FilterSidebar
        sections={sections}
        selected={selected}
        onChange={toggle}
        onClear={clearFilters}
        category={effectiveLockedCategory}
        subcategory={effectiveLockedSubcategory}
        price={{
          min: PRICE_MIN,
          max: PRICE_MAX,
          value: price,
          histogram,
          onChange: setPrice,
        }}
      />

      <div className="min-w-0 flex-1 bg-[#F7F5EF] px-2 py-6 pb-32 sm:px-6 md:pb-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h1 className="text-2xl font-semibold text-neutral-900 sm:text-3xl">
                {title}
              </h1>
              <span className="text-sm text-neutral-600 sm:text-base">
                {cardProducts.length} of {baseProducts.length} Gifts
              </span>
            </div>
            {description && (
              <p className="mt-1 text-sm text-neutral-600">{description}</p>
            )}
          </div>

          {/* Desktop sort dropdown */}
          <div className="hidden items-center gap-2 md:flex">
            <label
              htmlFor="desktop-sort"
              className="text-sm font-medium text-neutral-600"
            >
              Sort by:
            </label>
            <select
              id="desktop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortValue)}
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-900 outline-none focus:border-purple-900"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Vendor Category Pills (shown on vendor store page) */}
        {lockedVendorBrand && vendorCategories.length > 0 && (
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            <button
              type="button"
              onClick={() => {
                setStripCategoryId(null);
                setStripSubcategoryId(null);
              }}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                stripCategoryId === null
                  ? "bg-purple-900 text-white"
                  : "border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              All Categories
            </button>
            {vendorCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setStripCategoryId(cat.id);
                  setStripSubcategoryId(null);
                }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  stripCategoryId === cat.id
                    ? "bg-purple-900 text-white"
                    : "border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Subcategory / Category strip over product cards */}
        {stripItems.length > 0 && (
          <div className="mt-5">
            <SubcategoryStrip
              items={stripItems}
              onSelect={
                lockedOccasionId
                  ? undefined
                  : (item) => {
                      if (!item.id) return;
                      if (showOccasionStrip) {
                        setStripOccasionId((prev) =>
                          prev === item.id ? null : item.id!,
                        );
                      } else if (lockedVendorBrand || effectiveLockedCategory) {
                        setStripSubcategoryId((prev) =>
                          prev === item.id ? null : item.id!,
                        );
                      } else {
                        setStripCategoryId((prev) =>
                          prev === (item.id as CategoryId)
                            ? null
                            : (item.id as CategoryId),
                        );
                      }
                    }
              }
            />
          </div>
        )}

        {cardProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center">
            <h2 className="text-lg font-semibold text-neutral-900">
              No gifts found
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Try adjusting or clearing your filters to see more gifts.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-purple-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-900"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <section className="mt-5 grid grid-cols-2 gap-x-1 gap-y-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {cardProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
          </section>
        )}
      </div>

      {/* Mobile Sticky Filter & Sort Bar (above bottom bar) */}
      <div className="fixed inset-x-0 bottom-16 z-40 grid grid-cols-2 border-t border-neutral-200 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.06)] md:hidden">
        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="flex h-12 items-center justify-center gap-2 border-r border-neutral-200 text-sm font-semibold text-neutral-900 active:bg-neutral-50"
        >
          <SlidersHorizontal size={16} />
          <span>Filter</span>
          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-purple-900 px-1.5 text-[11px] font-semibold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setMobileSortOpen(true)}
          className="flex h-12 items-center justify-center gap-2 text-sm font-semibold text-neutral-900 active:bg-neutral-50"
        >
          <ArrowUpDown size={16} />
          <span className="truncate">Sort: {activeSortLabel}</span>
        </button>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div className="mt-12 flex flex-1 flex-col overflow-hidden rounded-t-2xl bg-white">
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <h2 className="text-lg font-semibold text-neutral-900">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-1.5 text-neutral-600 hover:bg-neutral-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <FilterSidebar
                mobile
                sections={sections}
                selected={selected}
                onChange={toggle}
                onClear={clearFilters}
                category={effectiveLockedCategory}
                subcategory={effectiveLockedSubcategory}
                price={{
                  min: PRICE_MIN,
                  max: PRICE_MAX,
                  value: price,
                  histogram,
                  onChange: setPrice,
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-neutral-200 bg-white p-4">
              <button
                type="button"
                onClick={() => {
                  clearFilters();
                  setMobileFilterOpen(false);
                }}
                className="rounded-full border border-neutral-300 py-2.5 text-sm font-semibold text-neutral-800"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-full bg-purple-900 py-2.5 text-sm font-semibold text-white"
              >
                Show {cardProducts.length} Gifts
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sort Bottom Sheet */}
      {mobileSortOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Sort products"
          onClick={() => setMobileSortOpen(false)}
        >
          <div
            className="w-full rounded-t-2xl bg-white p-5 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="text-base font-semibold text-neutral-900">
                Sort By
              </h2>
              <button
                type="button"
                onClick={() => setMobileSortOpen(false)}
                aria-label="Close sort"
                className="rounded-full p-1 text-neutral-500"
              >
                <X size={20} />
              </button>
            </div>
            <ul className="space-y-1">
              {SORT_OPTIONS.map((opt) => {
                const isSelected = sortBy === opt.value;
                return (
                  <li key={opt.value}>
                    <button
                      type="button"
                      onClick={() => {
                        setSortBy(opt.value);
                        setMobileSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium ${
                        isSelected
                          ? "bg-purple-50 text-purple-900"
                          : "text-neutral-800 hover:bg-neutral-50"
                      }`}
                    >
                      <span>{opt.label}</span>
                      {isSelected && <Check size={16} />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
