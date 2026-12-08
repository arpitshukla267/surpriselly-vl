import Link from "next/link";
import {
  ArrowRight,
  Baby,
  Briefcase,
  Cake,
  Clock,
  Crown,
  Flame,
  Flower2,
  Gift,
  GraduationCap,
  Handshake,
  Heart,
  HeartPulse,
  Home,
  Moon,
  Music,
  Package,
  Palette,
  Sparkles,
  Star,
  Sun,
  TreePine,
  Trophy,
} from "lucide-react";
import HorizontalCarousel from "@/components/product/HorizontalCarousel";
import { OCCASIONS } from "@/features/products/services/occasions";

// Lucide mein wedding rings icon nahi hai, isliye chhota custom SVG
function RingsIcon({
  className = "",
  strokeWidth = 1.75,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="9" cy="14" r="6" />
      <circle cx="15" cy="14" r="6" />
      <path d="M7 4h4l1 2-3 2-3-2z" />
    </svg>
  );
}

// Lucide mein diya icon nahi hai, isliye custom SVG
function DiyaIcon({
  className = "",
  strokeWidth = 1.75,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.5c2 2.5 3 4 3 5.800a3 3 0 0 1-6 0c0-1.800 1-3.300 3-5.800z" />
      <path d="M2.500 13.500h19c-.8 4.5-4.500 7-9.500 7s-8.700-2.500-9.500-7z" />
      <path d="M7 17c3 1.300 7 1.300 10 0" />
    </svg>
  );
}

const COLORS = {
  orange: "bg-[#fff0ea] text-[#f4511e]",
  yellow: "bg-[#fff6e5] text-[#e8a800]",
  purple: "bg-[#f5ecfe] text-[#6d14c4]",
  green: "bg-[#eaf8ef] text-[#139a55]",
  blue: "bg-[#e8f4fd] text-[#0d7cc1]",
  pink: "bg-[#fdeef2] text-[#db2777]",
};

// Label mein ye shabd mile to ye icon aur color lagega
const OCCASION_STYLES = [
  { match: /birthday/, icon: Cake, tile: COLORS.orange },
  { match: /wedding|marriage/, icon: RingsIcon, tile: COLORS.yellow },
  { match: /anniversary/, icon: Gift, tile: COLORS.purple },
  { match: /festiv/, icon: DiyaIcon, tile: COLORS.green },
  { match: /corporate|office/, icon: Briefcase, tile: COLORS.blue },
  { match: /valentine|love/, icon: Heart, tile: COLORS.pink },
  { match: /kid|child|baby|new ?born/, icon: Baby, tile: COLORS.blue },
  { match: /house|home/, icon: Home, tile: COLORS.green },
  { match: /graduat/, icon: GraduationCap, tile: COLORS.purple },
  { match: /diwali/, icon: Flame, tile: COLORS.orange },
  { match: /rakhi|raksha/, icon: Sparkles, tile: COLORS.pink },
  { match: /holi\b/, icon: Palette, tile: COLORS.purple },
  { match: /christmas|xmas/, icon: TreePine, tile: COLORS.green },
  { match: /new year/, icon: Clock, tile: COLORS.yellow },
  { match: /mother/, icon: Flower2, tile: COLORS.pink },
  { match: /father/, icon: Crown, tile: COLORS.blue },
  { match: /congrat/, icon: Trophy, tile: COLORS.yellow },
  { match: /thank/, icon: Handshake, tile: COLORS.orange },
  { match: /get well/, icon: HeartPulse, tile: COLORS.green },
];

// Jo naam upar match na ho, unhe bari-bari se alag icon milega
const SPARE_STYLES = [
  { icon: Star, tile: COLORS.yellow },
  { icon: Sun, tile: COLORS.orange },
  { icon: Music, tile: COLORS.blue },
  { icon: Moon, tile: COLORS.purple },
  { icon: Package, tile: COLORS.pink },
];

const ITEMS = OCCASIONS.map((item, index) => ({
  ...item,
  style:
    OCCASION_STYLES.find(({ match }) => match.test(item.label.toLowerCase())) ??
    SPARE_STYLES[index % SPARE_STYLES.length],
}));

export default function ShopByOccasion() {
  return (
    <section className="w-full bg-white py-14 font-sans md:py-16 lg:py-20">
      {/* Mobile: compact scrollable row */}
      <div className="md:hidden">
        <div className="flex items-center justify-between gap-3 px-5">
          <h2 className="text-lg font-medium tracking-tight text-neutral-950">
            Shop by Occasion
          </h2>
          <Link
            href="/occasions"
            className="inline-flex shrink-0 items-center gap-1 text-sm text-neutral-900 active:opacity-60"
          >
            View All
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-8 flex gap-4 overflow-x-auto px-5 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {ITEMS.map(({ id, label, href, style: { icon: Icon, tile } }) => (
            <Link
              key={id}
              href={href}
              className="flex w-[82px] shrink-0 flex-col items-center gap-3 transition-transform active:scale-95"
            >
              <div
                className={`flex h-16 w-full items-center justify-center rounded-2xl ${tile}`}
              >
                <Icon className="h-7 w-7" />
              </div>
              <span className="text-center text-xs leading-tight text-neutral-900">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop / Tablet */}
      <div className="mx-auto hidden max-w-[95vw] px-6 md:block lg:px-10">
        <h2 className="text-center text-4xl font-medium tracking-tight text-neutral-950">
          Hampers by Occasion
        </h2>

        <div className="mt-12">
          <HorizontalCarousel
            label="Occasions"
            itemClassName="w-[132px] sm:w-[156px]"
          >
            {ITEMS.map(({ id, label, href, style: { icon: Icon, tile } }) => (
              <div key={id}>
                <Link
                  href={href}
                  className={`group flex h-full min-h-40 flex-col items-center justify-center gap-3 rounded-3xl px-3 py-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${tile}`}
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/80 shadow-sm transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-10 w-10" strokeWidth={1.1} />
                  </span>
                  <span className="text-center text-sm font-medium leading-tight text-neutral-900">
                    {label}
                    <br />
                    Hampers
                  </span>
                </Link>
              </div>
            ))}
          </HorizontalCarousel>
        </div>
      </div>
    </section>
  );
}
