import Image from "next/image";
import Link from "next/link";

export type Subcategory = {
  id?: string;
  label: string;
  href?: string;
  image: string;
  active?: boolean;
};

type SubcategoryStripProps = {
  items: Subcategory[];
  onSelect?: (item: Subcategory) => void;
};

export default function SubcategoryStrip({
  items,
  onSelect,
}: SubcategoryStripProps) {
  return (
    <nav
      aria-label="Subcategories"
      className="-mx-1 overflow-x-auto px-1 py-2 [scrollbar-width:none]"
    >
      <ul className="flex gap-4 px-1">
        {items.map((s) => {
          const content = (
            <>
              <div
                className={`relative aspect-square overflow-hidden rounded-xl bg-neutral-100 ring-2 transition-all ${
                  s.active
                    ? "ring-purple-900 ring-offset-2"
                    : "ring-transparent"
                }`}
              >
                <Image
                  src={s.image}
                  alt={s.label}
                  fill
                  sizes="104px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span
                className={`mt-1.5 block truncate text-xs sm:text-sm ${
                  s.active
                    ? "font-semibold text-purple-900"
                    : "font-medium text-neutral-800"
                }`}
              >
                {s.label}
              </span>
            </>
          );

          return (
            <li
              key={s.id ?? s.href ?? s.label}
              className="w-[84px] shrink-0 sm:w-[104px]"
            >
              {onSelect || !s.href ? (
                <button
                  type="button"
                  onClick={() => onSelect?.(s)}
                  className="group block w-full text-center"
                >
                  {content}
                </button>
              ) : (
                <Link href={s.href} className="group block text-center">
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
