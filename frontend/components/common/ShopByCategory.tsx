"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Poppins } from "next/font/google";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Cake,
  Candy,
  Coffee,
  Flower2,
  Gamepad2,
  Gem,
  Gift,
  Heart,
  Home,
  LayoutGrid,
  PartyPopper,
  SprayCan,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import HomeProductCard from "@/components/product/HomeProductCard";
import ProductCardSkeleton from "@/components/product/ProductCardSkeleton";
import type { CategoryId } from "@/features/products/services/categories";
import { useCatalog } from "@/features/products/components/CatalogProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  cake: Cake,
  flower: Flower2,
  candy: Candy,
  game: Gamepad2,
  gem: Gem,
  coffee: Coffee,
  home: Home,
  spray: SprayCan,
  party: PartyPopper,
  gift: Gift,
  briefcase: Briefcase,
  heart: Heart,
  leaf: Leaf,
};

const INITIAL_ROWS = 2;
const ROWS_PER_LOAD = 2;
const SKELETON_MS = 1000;
const STICKY_TOP = 80; // matches "top-20" on the sticky bar (20 x 4px)

/* Must match the grid classes below:
   phone 2, sm 3, lg 4, xl 5 columns */
function useColumns() {
  const [cols, setCols] = useState(5);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCols(w >= 1280 ? 5 : w >= 1024 ? 4 : w >= 640 ? 3 : 2);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return cols;
}

/* Fade-up on mount, staggered by delay */
function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(true), 30);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div
      style={{ transitionDelay: `${delay}ms` }}
      className={`h-full transition-all duration-500 ease-out ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

export default function ShopByCategory() {
  const { categories, filterProducts } = useCatalog();
  const cols = useColumns();

  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [loading, setLoading] = useState(false);
  const [thumb, setThumb] = useState({ width: 100, left: 0, visible: false });

  const chipsRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  /* On category change, bring the product grid to the top (below the sticky bar) */
  const selectCategory = (id: CategoryId | "all") => {
    setCategory(id);

    const grid = gridRef.current;
    const bar = stickyRef.current;
    if (!grid || !bar) return;

    const target =
      grid.getBoundingClientRect().top +
      window.scrollY -
      (STICKY_TOP + bar.offsetHeight);

    // Only scroll if the user has already scrolled into the grid
    if (window.scrollY > target) {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  /* ---------- scroll indicator under category cards ---------- */
  const updateThumb = useCallback(() => {
    const el = chipsRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    if (scrollWidth <= clientWidth + 1) {
      setThumb({ width: 100, left: 0, visible: false });
      return;
    }

    setThumb({
      width: (clientWidth / scrollWidth) * 100,
      left: (scrollLeft / scrollWidth) * 100,
      visible: true,
    });
  }, []);

  useEffect(() => {
    const el = chipsRef.current;
    if (!el) return;

    updateThumb();
    const resizeObserver = new ResizeObserver(updateThumb);
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, [updateThumb, categories]);

  /* ---------- products + progressive reveal ---------- */
  const products = useMemo(() => {
    const list = filterProducts({
      categoryId: category === "all" ? undefined : category,
    });
    return [...list].sort((a, b) => b.reviews - a.reviews);
  }, [category, filterProducts]);

  const isMobile = cols === 2;
  const visibleCount = isMobile
    ? Math.min(INITIAL_ROWS * 2, products.length)
    : Math.min(rows * cols, products.length);
  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = !isMobile && products.length > visibleCount;
  const viewAllHref =
    category === "all" ? "/products" : `/products?category=${category}`;
  const skeletonCount = Math.min(
    cols * ROWS_PER_LOAD,
    products.length - visibleCount,
  );

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Category change: back to the first 2 rows
  useEffect(() => {
    clearTimer();
    setLoading(false);
    setRows(INITIAL_ROWS);
  }, [category]);

  useEffect(() => clearTimer, []);

  // When the sentinel below the grid enters view: 1s skeleton, then next 2 rows
  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;

    setLoading(true);
    timerRef.current = window.setTimeout(() => {
      setRows((r) => r + ROWS_PER_LOAD);
      setLoading(false);
      timerRef.current = null;
    }, SKELETON_MS);
  }, [loading, hasMore]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "0px 0px 120px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading, loadMore, visibleCount]);

  return (
    <section className={`${poppins.className} w-full bg-white py-8 lg:py-10`}>
      <div className="mx-auto max-w-[100vw] md:max-w-[95vw] px-2 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-6 flex items-center justify-between gap-3 md:items-end">
          <h2 className="text-xl font-medium tracking-tight text-neutral-900 sm:text-2xl md:text-4xl">
            Shop by Category
          </h2>

          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-purple-900 transition-opacity duration-200 hover:opacity-75 active:scale-95 md:rounded-full md:border md:border-neutral-900 md:px-6 md:py-2.5 md:text-sm md:font-normal md:text-neutral-900 md:hover:bg-neutral-900 md:hover:text-white md:hover:opacity-100"
          >
            <span className="md:hidden">View All</span>
            <span className="hidden md:inline">View All Products</span>
            <ArrowRight size={14} strokeWidth={2} className="md:h-4 md:w-4" />
          </Link>
        </div>

        {/* Category cards */}
        <div ref={stickyRef} className="sticky top-27 md:top-29 z-10 bg-white">
          <div
            ref={chipsRef}
            onScroll={updateThumb}
            className="flex gap-3 overflow-x-auto scroll-smooth px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[
              { id: "all" as const, label: "All Products", icon: LayoutGrid },
              ...categories
                .filter(
                  (item) =>
                    "showInProductFilters" in item && item.showInProductFilters,
                )
                .map((item) => ({
                  id: item.id,
                  label: item.label,
                  icon: CATEGORY_ICONS[item.icon] ?? Gift,
                })),
            ].map(({ id, label, icon: Icon }) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectCategory(id)}
                  aria-pressed={active}
                  className={`flex md:h-[110px] h-[80px] w-[80px] md:w-[110px] shrink-0 flex-col items-center justify-center gap-1 md:gap-2 rounded-xl md:rounded-2xl px-1 md:px-2 text-center text-[11px] md:text-sm font-normal leading-tight transition-all duration-200 ${
                    active
                      ? "bg-purple-100 text-purple-900 shadow-[0_0_0_2px_rgba(168,85,247,0.35)]"
                      : "bg-white text-neutral-900 shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 hover:shadow-md"
                  }`}
                >
                  <Icon
                    strokeWidth={1.5}
                    className="h-6 w-6 md:h-[30px] md:w-[30px] text-purple-700"
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Scroll indicator */}
          {thumb.visible && (
            <div
              aria-hidden
              className="relative mt-3 h-[3px] w-full overflow-hidden rounded-full bg-purple-100"
            >
              <div
                className="absolute inset-y-0 rounded-full bg-purple-700 transition-[left] duration-100 ease-out"
                style={{ width: `${thumb.width}%`, left: `${thumb.left}%` }}
              />
            </div>
          )}
        </div>

        {/* Product grid */}
        <div ref={gridRef} className="pt-6">
          {products.length === 0 ? (
            <div className="mt-12 rounded-2xl bg-rose-50 py-16 text-center">
              <p className="text-lg font-medium text-neutral-900">
                No products found.
              </p>
              <p className="mt-1 text-sm font-light text-neutral-500">
                Try selecting a different category or check back later for new
                products.
              </p>
              <button
                type="button"
                onClick={() => selectCategory("all")}
                className="mt-5 rounded-full border border-neutral-900 px-6 py-2 text-sm font-normal text-neutral-900 transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95"
              >
                Show all products
              </button>
            </div>
          ) : (
            <>
              <ul className="grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                {visibleProducts.map((product, index) => (
                  <li key={`${category}-${product.id}`} className="h-full">
                    <Reveal delay={(index % cols) * 70}>
                      <HomeProductCard product={product} addButton="cart" />
                    </Reveal>
                  </li>
                ))}

                {loading &&
                  Array.from({ length: skeletonCount }).map((_, i) => (
                    <li key={`skeleton-${i}`} className="h-full">
                      <ProductCardSkeleton />
                    </li>
                  ))}
              </ul>

              {/* Scroll trigger */}
              {hasMore && <div ref={sentinelRef} aria-hidden className="h-8" />}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
