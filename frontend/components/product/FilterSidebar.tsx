"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export type FilterOption = { value: string; label: string; count?: number };
export type FilterSection = {
  id: string; // e.g. "category" | "subcategory" | "flavour" | "personalise"
  title: string;
  options: FilterOption[];
};

export type PriceFilter = {
  min: number; // slider lower bound
  max: number; // slider upper bound
  value: [number, number];
  histogram?: number[]; // bar heights (any scale), optional
  onChange: (value: [number, number]) => void;
};

type Props = {
  sections: FilterSection[];
  selected: Record<string, string[]>;
  onChange: (sectionId: string, value: string) => void;
  price?: PriceFilter;
  onClear?: () => void;
  /** Slug of the currently open category page, if any */
  category?: string;
  /** Slug of the currently open subcategory page, if any */
  subcategory?: string;
  /** Render as inline mobile drawer content instead of sticky desktop aside */
  mobile?: boolean;
};

/**
 * Sidebar is glued to the left edge, the navbar and the bottom of the screen.
 * Set --navbar-h on <html>/<body> (e.g. 4rem) to match your navbar height.
 * No margin, no border radius.
 *
 * Context-aware sections:
 *  - Subcategory page -> "category" and "subcategory" sections are hidden
 *  - Category page    -> "category" section is hidden, "subcategory" is shown
 *  - Any other page   -> everything is shown
 */
export default function FilterSidebar({
  sections,
  selected,
  onChange,
  price,
  onClear,
  category,
  subcategory,
  mobile = false,
}: Props) {
  const [open, setOpen] = useState<Record<string, boolean>>({ price: true });
  const toggle = (id: string) => setOpen((p) => ({ ...p, [id]: !p[id] }));

  const hiddenIds = new Set<string>();
  if (subcategory) {
    hiddenIds.add("category");
    hiddenIds.add("subcategory");
  } else if (category) {
    hiddenIds.add("category");
  }

  const visibleSections = sections.filter((s) => !hiddenIds.has(s.id));

  // Count only selections in sections that are actually visible
  const totalSelected = visibleSections.reduce(
    (n, s) => n + (selected[s.id]?.length ?? 0),
    0,
  );

  const containerClass = mobile
    ? "w-full bg-white"
    : "hidden md:block sticky top-[var(--navbar-h,4rem)] h-[calc(100vh-var(--navbar-h,4rem))] w-72 shrink-0 self-start overflow-y-auto overscroll-contain border-r border-neutral-200 bg-white [scrollbar-width:thin]";

  return (
    <aside className={containerClass}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-5">
        <h2 className="text-xl font-semibold text-neutral-900">
          Filter
          {totalSelected > 0 && (
            <span className="ml-2 rounded-full bg-neutral-900 px-2 py-0.5 align-middle text-xs font-medium text-white">
              {totalSelected}
            </span>
          )}
        </h2>
        {totalSelected > 0 && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-neutral-500 underline-offset-2 hover:text-neutral-900 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Price */}
      {price && (
        <Section
          id="price"
          title="Price"
          isOpen={!!open.price}
          onToggle={() => toggle("price")}
        >
          <PriceRange {...price} />
        </Section>
      )}

      {/* Other sections */}
      {visibleSections.map((section) => {
        const count = selected[section.id]?.length ?? 0;
        return (
          <Section
            key={section.id}
            id={section.id}
            title={section.title}
            badge={count}
            isOpen={!!open[section.id]}
            onToggle={() => toggle(section.id)}
          >
            <ul className="space-y-1">
              {section.options.map((opt) => {
                const checked =
                  selected[section.id]?.includes(opt.value) ?? false;
                return (
                  <li key={opt.value}>
                    <label className="flex cursor-pointer items-center gap-3 px-1 py-1.5 text-sm text-neutral-700 hover:bg-neutral-50">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onChange(section.id, opt.value)}
                        className="h-4 w-4 border-neutral-300 accent-neutral-900"
                      />
                      <span className="flex-1">{opt.label}</span>
                      {opt.count !== undefined && (
                        <span className="text-xs text-neutral-400">
                          {opt.count}
                        </span>
                      )}
                    </label>
                  </li>
                );
              })}
            </ul>
          </Section>
        );
      })}
    </aside>
  );
}

/* ---------- accordion section (smooth expand) ---------- */
function Section({
  id,
  title,
  badge = 0,
  isOpen,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  badge?: number;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-neutral-100">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`filter-${id}`}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-neutral-50"
      >
        <span className="flex items-center gap-2 text-base font-medium text-neutral-900">
          {title}
          {badge > 0 && (
            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">
              {badge}
            </span>
          )}
        </span>
        {isOpen ? (
          <Minus size={16} className="text-neutral-700" />
        ) : (
          <Plus size={16} className="text-neutral-700" />
        )}
      </button>

      {/* grid-rows trick = smooth height animation, panel content grows naturally */}
      <div
        id={`filter-${id}`}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- price histogram + dual slider + inputs ---------- */
function PriceRange({ min, max, value, histogram, onChange }: PriceFilter) {
  const [lo, hi] = value;
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const peak = Math.max(...(histogram ?? [1]), 1);

  const setLo = (v: number) => onChange([Math.min(v, hi), hi]);
  const setHi = (v: number) => onChange([lo, Math.max(v, lo)]);

  const thumb =
    "pointer-events-none absolute inset-0 h-5 w-full appearance-none bg-transparent " +
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 " +
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full " +
    "[&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-neutral-400 [&::-webkit-slider-thumb]:bg-white " +
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 " +
    "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-neutral-400 [&::-moz-range-thumb]:bg-white";

  return (
    <div>
      {/* histogram */}
      {histogram && (
        <div className="flex h-14 items-end gap-0.5">
          {histogram.map((h, i) => {
            const barStart = min + (i / histogram.length) * (max - min);
            const barEnd = min + ((i + 1) / histogram.length) * (max - min);
            const active = barEnd > lo && barStart < hi;
            return (
              <div
                key={i}
                style={{ height: `${(h / peak) * 100}%` }}
                className={`flex-1 transition-colors ${
                  active ? "bg-neutral-300" : "bg-neutral-100"
                }`}
              />
            );
          })}
        </div>
      )}

      {/* min / max labels */}
      <div className="mt-3 flex justify-between text-[11px] text-neutral-500">
        <span>₹ {min}</span>
        <span>₹ {max}+</span>
      </div>

      {/* dual slider */}
      <div className="relative mt-2 h-5">
        <div className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-neutral-200" />
        <div
          className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-neutral-900"
          style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={lo}
          aria-label="Minimum price"
          onChange={(e) => setLo(Number(e.target.value))}
          className={thumb}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={hi}
          aria-label="Maximum price"
          onChange={(e) => setHi(Number(e.target.value))}
          className={thumb}
        />
      </div>

      {/* number inputs */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {[
          { label: "Minimum", v: lo, set: setLo },
          { label: "Maximum", v: hi, set: setHi },
        ].map((f) => (
          <label key={f.label} className="text-center text-sm text-neutral-700">
            {f.label}
            <div className="mt-1.5 flex items-center border border-neutral-300 px-2 py-1.5 focus-within:border-neutral-900">
              <span className="text-neutral-500">₹</span>
              <input
                type="number"
                value={f.v}
                min={min}
                max={max}
                onChange={(e) => f.set(Number(e.target.value))}
                className="w-full bg-transparent px-1 text-left outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}