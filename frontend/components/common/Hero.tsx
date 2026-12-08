import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, ShieldCheck, Zap } from "lucide-react";
import PromoBanner from "@/components/common/PromoBanner";

const FEATURES = [
  { icon: Zap, lines: ["Same Day", "Delivery in Jhansi"] },
  { icon: Gift, lines: ["Curated", "Hampers"] },
  { icon: ShieldCheck, lines: ["Trusted", "Sellers"] },
];

export default function Hero() {
  return (
    <section className="w-full bg-white">

      {/* Mobile: compact promo banner */}
      <div className="px-4 py-3 md:hidden">
        <PromoBanner />
      </div>

      {/* Desktop / Tablet: original hero */}
      <div className="mx-auto hidden max-w-[95vw] items-center gap-10 px-6 py-10 md:grid md:max-w-[90vw] lg:grid-cols-2 lg:px-10 lg:pt-24">
        {/* Left content */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-800">
            Curated Gift Hampers
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-neutral-950 md:text-5xl lg:text-6xl">
            Make Every
            <br />
            Occasion{" "}
            <span className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Special.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-xl leading-snug text-neutral-500">
            Thoughtful gift hampers, beautifully curated and delivered to your
            loved ones.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/gift-hampers"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-7 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Shop Hampers
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/occasions"
              className="inline-flex items-center rounded-full bg-neutral-100 px-7 py-3.5 text-[15px] font-medium text-neutral-900 transition-colors hover:bg-neutral-200"
            >
              Explore Occasions
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
            {FEATURES.map(({ icon: Icon, lines }) => (
              <li key={lines.join(" ")} className="flex items-center gap-3">
                <Icon
                  size={26}
                  strokeWidth={1.5}
                  className="text-neutral-800"
                />
                <span className="text-sm leading-tight text-neutral-800">
                  {lines[0]}
                  <br />
                  {lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right image */}
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/hero/hero_1.png"
            alt="Surprisselly curated gift hamper with candle, mug, chocolates and ribbon"
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
