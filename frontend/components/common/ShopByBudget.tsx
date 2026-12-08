import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const BUDGET_TIERS = [
  { label: "₹299", maxPrice: 299 },
  { label: "₹499", maxPrice: 499 },
  { label: "₹999", maxPrice: 999 },
  { label: "₹1,499", maxPrice: 1499 },
  { label: "₹1,999", maxPrice: 1999 },
] as const;

export default function ShopByBudget() {
  return (
    <section
      aria-labelledby="shop-by-budget-heading"
      className={`${poppins.className} w-full bg-white py-8 lg:py-12`}
    >
      <div className="mx-auto max-w-[95vw] px-4 sm:px-6 lg:px-10">
        <h2
          id="shop-by-budget-heading"
          className="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl md:text-4xl"
        >
          Shop by Budget
        </h2>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-6 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible">
          {BUDGET_TIERS.map((tier) => (
            <Link
              key={tier.maxPrice}
              href={`/products?maxPrice=${tier.maxPrice}`}
              className="group flex min-w-[31%] shrink-0 flex-col items-center justify-center rounded-2xl bg-[#f3ebff] px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ebe0ff] hover:shadow-sm active:scale-95 sm:min-w-[160px] md:min-w-0 md:py-7"
            >
              <span className="text-xs font-normal text-[#5b21b6] sm:text-sm">
                Gifts under
              </span>
              <span className="mt-1 text-xl font-bold tracking-tight text-[#4c1d95] sm:text-2xl md:text-3xl">
                {tier.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
