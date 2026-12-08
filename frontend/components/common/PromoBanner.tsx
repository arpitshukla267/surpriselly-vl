"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type PromoSlide = {
  id: string;
  line1: string;
  line2: string;
  accent: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
};

const DEFAULT_SLIDES: PromoSlide[] = [
  {
    id: "minutes",
    line1: "Send Gifts to",
    line2: "Loved Ones in",
    accent: "Minutes.",
    ctaLabel: "Shop Now",
    href: "/gift-hampers",
    image: "/images/hero/hero_1.png",
    imageAlt: "Curated gift box with red ribbon and flowers",
  },
  {
    id: "same-day",
    line1: "Same-Day Gift",
    line2: "Delivery Across",
    accent: "Jhansi.",
    ctaLabel: "Explore",
    href: "/collections/essentials",
    image: "/images/products/hamper.webp",
    imageAlt: "Same day delivery gift hamper",
  },
  {
    id: "occasions",
    line1: "Thoughtful Picks",
    line2: "For Every",
    accent: "Occasion.",
    ctaLabel: "View All",
    href: "/occasions",
    image: "/images/hero/hero_1.png",
    imageAlt: "Gift hampers for special occasions",
  },
];

export default function PromoBanner({
  slides = DEFAULT_SLIDES,
  className = "",
}: {
  slides?: PromoSlide[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <div className={`w-full bg-white py-5 md:py-6 ${className}`}>
      <div className="mx-auto max-w-[100vw] px-4 sm:px-6 md:max-w-[95vw] lg:px-10">
        <div className="relative flex min-h-[230px] items-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#fff3f6] via-[#fde8ee] to-[#fad7e2] px-5 py-8 sm:px-8 md:min-h-0 md:rounded-3xl md:px-12 md:py-10 md:shadow-[0_2px_14px_rgba(0,0,0,0.04)]">
          <div className="grid w-full grid-cols-[1.15fr_0.85fr] items-center gap-3 sm:gap-6">
            {/* Left copy & CTA */}
            <div className="min-w-0">
              <h2 className="text-[20px] font-semibold leading-[1.18] tracking-tight text-neutral-950 sm:text-3xl md:text-4xl">
                {activeSlide.line1}
                <br />
                {activeSlide.line2}
                <br />
                <span className="bg-gradient-to-r from-[#e11d48] via-[#db2777] to-[#6b21a8] bg-clip-text font-bold text-transparent">
                  {activeSlide.accent}
                </span>
              </h2>

              <Link
                href={activeSlide.href}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#b91c1c] active:scale-95 sm:mt-6 sm:px-6 sm:py-2.5 sm:text-sm"
              >
                {activeSlide.ctaLabel}
                <ArrowRight size={14} strokeWidth={2.2} />
              </Link>
            </div>

            {/* Right visual */}
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                fill
                sizes="(min-width: 768px) 40vw, 45vw"
                className="object-contain drop-shadow-md transition-transform duration-300"
              />
            </div>
          </div>
        </div>

        {/* Carousel dots */}
        <div className="mt-2.5 flex items-center justify-center gap-1.5">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show banner ${index + 1}`}
                aria-pressed={isActive}
                className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                  isActive ? "bg-purple-800" : "bg-neutral-300"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
