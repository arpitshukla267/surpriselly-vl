import Image from "next/image";
import Link from "next/link";
import HorizontalCarousel from "@/components/product/HorizontalCarousel";
import { PRODUCT_ATTRIBUTES } from "@/features/products/services/attributes";

export default function ShopByOccasion() {
  const occasions = PRODUCT_ATTRIBUTES.occasion.values;

  return (
     <section className="w-full bg-white py-10 font-sans lg:py-14">
      <div className="mx-auto max-w-[95vw] px-6 lg:px-10">
        <h2 className="text-center text-4xl font-semibold tracking-tight text-neutral-950">
          Hampers by Occasion
        </h2>

        <div className="mt-8">
          <HorizontalCarousel
            label="Occasions"
            itemClassName="w-[132px] sm:w-[156px]"
          >
          {occasions.map((item) => (
            <div key={item.id}>
              <Link
                href={item.href}
                className="group flex h-full min-h-40 flex-col items-center justify-center gap-3 rounded-3xl bg-neutral-50 px-3 py-6 transition-all duration-200 hover:-translate-y-1 hover:bg-neutral-100 hover:shadow-md"
              >
                <div className="relative h-16 w-16 transition-transform duration-200 group-hover:scale-110">
                  <Image
                    src={item.image}
                    alt={`${item.label} hampers`}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <span className="text-center text-sm font-medium leading-tight text-neutral-900">
                  {item.label}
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
