import Link from "next/link";
import { Poppins } from "next/font/google";
import { ArrowRight, Briefcase, Gem } from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export default function BigCelebrations() {
  return (
    <section
      aria-labelledby="big-celebrations-heading"
      className={`${poppins.className} w-full bg-white py-8 lg:py-12`}
    >
      <div className="mx-auto max-w-[100vw] px-3 sm:px-6 md:max-w-[95vw] lg:px-10">
        <h2
          id="big-celebrations-heading"
          className="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl md:text-4xl"
        >
          Big Celebrations
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:gap-4">
          <Link
            href="/occasions/wedding"
            className="group flex flex-col justify-between rounded-2xl bg-[#f3ebff] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ebe0ff] hover:shadow-sm active:scale-[0.99] sm:p-6"
          >
            <Gem
              size={22}
              strokeWidth={1.75}
              className="text-purple-700 sm:h-6 sm:w-6"
            />
            <div className="mt-3 sm:mt-4">
              <h3 className="text-base font-semibold tracking-tight text-neutral-950 sm:text-lg md:text-xl">
                Wedding gifts
              </h3>
              <p className="mt-1 text-xs font-normal leading-snug text-neutral-600 sm:text-sm">
                Return gifts &amp; welcome hampers
              </p>
            </div>
          </Link>

          <Link
            href="/corporate-gifts"
            className="group flex flex-col justify-between rounded-2xl bg-[#fdf1e8] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fae6d6] hover:shadow-sm active:scale-[0.99] sm:p-6"
          >
            <Briefcase
              size={22}
              strokeWidth={1.75}
              className="text-[#7c4a36] sm:h-6 sm:w-6"
            />
            <div className="mt-3 sm:mt-4">
              <h3 className="text-base font-semibold tracking-tight text-neutral-950 sm:text-lg md:text-xl">
                Corporate gifts
              </h3>
              <p className="mt-1 text-xs font-normal leading-snug text-neutral-600 sm:text-sm">
                Employee &amp; client gifting
              </p>
            </div>
          </Link>
        </div>

        <Link
          href="/corporate-gifts"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition-colors duration-200 hover:bg-neutral-50 active:scale-[0.99] md:mt-4 md:py-3.5"
        >
          Request a bulk quotation
          <ArrowRight size={16} strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
