"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrowClassName =
  "absolute top-[calc(50%-6px)] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-neutral-800 shadow-md backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95";

export default function HorizontalCarousel({
  children,
  label,
  itemClassName,
}: {
  children: ReactNode;
  label: string;
  itemClassName: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const list = listRef.current;
    if (!list) return;

    setCanScrollLeft(list.scrollLeft > 0);
    setCanScrollRight(list.scrollLeft + list.clientWidth < list.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    updateScrollState();
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(list);
    return () => resizeObserver.disconnect();
  }, [updateScrollState]);

  const scroll = (direction: -1 | 1) => {
    const list = listRef.current;
    if (!list) return;

    list.scrollBy({
      left: direction * list.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={`Previous ${label}`}
          className={`${arrowClassName} left-2`}
        >
          <ChevronLeft size={22} strokeWidth={1.75} />
        </button>
      )}

      {canScrollRight && (
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={`Next ${label}`}
          className={`${arrowClassName} right-2`}
        >
          <ChevronRight size={22} strokeWidth={1.75} />
        </button>
      )}

      <ul
        ref={listRef}
        aria-label={label}
        onScroll={updateScrollState}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Array.isArray(children)
          ? children.map((child, index) => (
              <li
                key={index}
                className={`shrink-0 snap-start ${itemClassName}`}
              >
                {child}
              </li>
            ))
          : (
              <li className={`shrink-0 snap-start ${itemClassName}`}>
                {children}
              </li>
            )}
      </ul>
    </div>
  );
}