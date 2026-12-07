"use client";

import { useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductGallery({
  name,
  images,
  bestseller,
}: {
  name: string;
  images: readonly string[];
  bestseller: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [unavailableImages, setUnavailableImages] = useState<Set<string>>(
    new Set(),
  );
  const touchStartX = useRef<number | null>(null);
  const hasMultipleImages = images.length > 1;
  const goToPrevious = () =>
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  const goToNext = () => setActiveIndex((index) => (index + 1) % images.length);
  const activeImage = images[activeIndex];
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const touchEndX = event.changedTouches[0]?.clientX;
    if (touchStartX.current !== null && touchEndX !== undefined) {
      if (touchStartX.current - touchEndX > 50) goToNext();
      if (touchEndX - touchStartX.current > 50) goToPrevious();
    }
    touchStartX.current = null;
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      {hasMultipleImages && (
        <div className="hidden shrink-0 flex-col gap-3 lg:flex">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={activeIndex === index}
              className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 ${
                activeIndex === index
                  ? "border-purple-800"
                  : "border-transparent"
              }`}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
                onError={() =>
                  setUnavailableImages((current) =>
                    new Set(current).add(image),
                  )
                }
              />
            </button>
          ))}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div
          className="relative aspect-square overflow-hidden rounded-2xl bg-[#F7F5EF] touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <Image
            src={unavailableImages.has(activeImage) ? "/hero.png" : activeImage}
            alt={name}
            fill
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
            onError={() =>
              setUnavailableImages((current) =>
                new Set(current).add(activeImage),
              )
            }
          />
          {bestseller && (
            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-purple-900 shadow-sm">
              Bestseller
            </span>
          )}
          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous product image"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-sm lg:hidden"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next product image"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-sm lg:hidden"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        {hasMultipleImages && (
          <div className="mt-3 flex justify-center gap-2 lg:hidden">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={activeIndex === index}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-6 bg-purple-800"
                    : "w-2 bg-neutral-300"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
