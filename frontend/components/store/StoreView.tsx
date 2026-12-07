"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Store } from "lucide-react";
import ProductListing from "@/components/product/ProductListing";
import { useCatalog } from "@/features/products/components/CatalogProvider";
import { VENDORS, type Vendor } from "@/features/vendors/services/vendors";

type StoreViewProps = {
  vendor?: Vendor;
};

export default function StoreView({ vendor }: StoreViewProps) {
  const { products } = useCatalog();

  // Vendor selected: render the same Store page with that vendor's categories, subcategories & products
  if (vendor) {
    return (
      <div className="min-h-screen w-full bg-[#F7F5EF]">
        {/* Vendor Cover Banner */}
        <section className="relative w-full overflow-hidden border-b border-neutral-200 bg-neutral-900">
          <div className="relative h-44 w-full sm:h-56">
            <Image
              src={vendor.coverImage}
              alt={vendor.name}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
          </div>

          <div className="relative mx-auto -mt-28 max-w-[1536px] px-4 pb-6 sm:-mt-32 sm:px-6 lg:px-10">
            <Link
              href="/store"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <ArrowLeft size={14} />
              All Stores
            </Link>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  {vendor.name}
                </h1>
                <p className="mt-1 max-w-xl text-sm text-neutral-200 sm:text-base">
                  {vendor.tagline}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-neutral-900">
                <MapPin size={14} className="text-purple-900" />
                {vendor.location}
              </span>
            </div>
          </div>
        </section>

        {/* Quick Vendor Switcher */}
        <div className="border-b border-neutral-200 bg-white px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-[1536px] items-center gap-2 overflow-x-auto [scrollbar-width:none]">
            {VENDORS.map((v) => {
              const isActive = v.slug === vendor.slug;
              return (
                <Link
                  key={v.id}
                  href={v.href}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-purple-900 text-white"
                      : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {v.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Vendor's categories, subcategories & products */}
        <ProductListing
          title={`${vendor.name} Store`}
          lockedVendorBrand={vendor.name}
        />
      </div>
    );
  }

  // No vendor selected: show all vendors with name and cover image
  return (
    <section className="min-h-[calc(100vh-5rem)] w-full bg-[#F7F5EF] px-4 py-8 pb-24 sm:px-6 md:pb-12 lg:px-10">
      <div className="mx-auto max-w-[1536px]">
        <header className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-semibold text-purple-900">
            <Store size={14} />
            Local Gift Boutiques
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Gift Stores &amp; Vendors
          </h1>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Explore our trusted gift vendors. Click any store to browse their
            categories, subcategories, and products.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VENDORS.map((v) => {
            const count = products.filter((p) => p.brand === v.name).length;

            return (
              <Link
                key={v.id}
                href={v.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-900 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={v.coverImage}
                    alt={v.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                      <MapPin size={12} />
                      {v.location}
                    </span>
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-900">
                      {count} {count === 1 ? "Product" : "Products"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h2 className="truncate text-xl font-semibold text-neutral-900 group-hover:text-purple-900">
                      {v.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm text-neutral-600">
                      {v.tagline}
                    </p>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-900 transition-colors group-hover:bg-purple-900 group-hover:text-white">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
