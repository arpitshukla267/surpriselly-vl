"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "@/features/products/services/products";
import { useCatalog } from "@/features/products/components/CatalogProvider";

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

const CARD = "bg-white md:rounded-lg md:border md:border-neutral-200";

export default function CartPage() {
  const { cartItems, setCartQuantity } = useCatalog();
  const items = PRODUCTS.filter((product) => cartItems[product.id] > 0);

  const count = items.reduce((sum, p) => sum + cartItems[p.id], 0);
  const total = items.reduce((sum, p) => sum + p.price * cartItems[p.id], 0);
  const mrp = items.reduce(
    (sum, p) => sum + Math.max(p.originalPrice, p.price) * cartItems[p.id],
    0,
  );
  const savings = mrp - total;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-neutral-100 px-4 py-10">
        <div className="mx-auto max-w-md rounded-lg bg-white px-6 py-14 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-purple-800">
            <ShoppingBag size={28} strokeWidth={1.5} />
          </span>
          <h1 className="mt-5 text-lg font-medium text-neutral-900">
            Your cart is empty
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Explore the catalog and find a thoughtful gift.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex rounded-md bg-purple-900 px-8 py-3 text-sm font-medium text-white hover:bg-purple-800"
          >
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="mx-auto max-w-[1150px] md:px-6 md:py-6">
        <div className="grid items-start gap-2 md:gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-2 md:space-y-4">
            {/* Delivery location */}
            <div className={`${CARD} flex items-center gap-3 px-4 py-3.5`}>
              <MapPin size={18} className="shrink-0 text-purple-900" />
              <p className="text-sm text-neutral-600">
                Deliver to{" "}
                <span className="font-medium text-neutral-900">Jhansi</span>
              </p>
            </div>

            {/* Items */}
            <section className={CARD}>
              <h1 className="border-b border-neutral-100 px-4 py-4 text-base font-medium text-neutral-900 sm:px-5">
                My Cart ({count})
              </h1>

              <ul className="divide-y divide-neutral-100">
                {items.map((product) => {
                  const quantity = cartItems[product.id];
                  const href = `/products/${product.id}`;
                  const off =
                    product.originalPrice > product.price
                      ? Math.round(
                          (1 - product.price / product.originalPrice) * 100,
                        )
                      : 0;

                  return (
                    <li key={product.id} className="px-4 py-4 sm:px-5">
                      <div className="flex gap-4">
                        <Link
                          href={href}
                          className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-neutral-50 sm:h-28 sm:w-28"
                        >
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <Link
                            href={href}
                            className="line-clamp-2 text-sm text-neutral-900 hover:text-purple-800 sm:text-base"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-0.5 truncate text-xs text-neutral-500">
                            {product.subtitle}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-x-2">
                            <span className="text-base font-semibold text-neutral-900">
                              {formatPrice(product.price)}
                            </span>
                            {off > 0 && (
                              <>
                                <span className="text-xs text-neutral-400 line-through">
                                  {formatPrice(product.originalPrice)}
                                </span>
                                <span className="text-xs font-medium text-emerald-600">
                                  {off}% off
                                </span>
                              </>
                            )}
                          </div>

                          <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-600">
                            <Truck size={14} className="shrink-0" />
                            Earliest delivery: {product.deliveryLabel}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex w-24 items-center justify-between rounded-md border border-neutral-300 sm:w-28">
                          <button
                            type="button"
                            onClick={() =>
                              setCartQuantity(product.id, quantity - 1)
                            }
                            aria-label={`Decrease ${product.name} quantity`}
                            className="p-2 text-neutral-700 hover:text-purple-800"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setCartQuantity(product.id, quantity + 1)
                            }
                            aria-label={`Increase ${product.name} quantity`}
                            className="p-2 text-neutral-700 hover:text-purple-800"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setCartQuantity(product.id, 0)}
                          aria-label={`Remove ${product.name} from cart`}
                          className="flex items-center gap-1.5 py-2 text-sm text-neutral-600 hover:text-red-600"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          {/* Price details */}
          <aside className="lg:sticky lg:top-36">
            <section id="price-details" className={`${CARD} scroll-mt-32`}>
              <h2 className="border-b border-neutral-100 px-5 py-4 text-sm font-medium uppercase tracking-wide text-neutral-500">
                Price details
              </h2>

              <dl className="space-y-3 px-5 py-4 text-sm text-neutral-700">
                <div className="flex justify-between">
                  <dt>
                    Price ({count} item{count === 1 ? "" : "s"})
                  </dt>
                  <dd>{formatPrice(mrp)}</dd>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between">
                    <dt>Discount</dt>
                    <dd className="text-emerald-600">
                      − {formatPrice(savings)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt>Delivery charges</dt>
                  <dd className="text-neutral-500">At checkout</dd>
                </div>
                <div className="flex justify-between border-t border-dashed border-neutral-200 pt-3 text-base font-semibold text-neutral-900">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>

              {savings > 0 && (
                <p className="px-5 pb-4 text-sm font-medium text-emerald-600">
                  You save {formatPrice(savings)} on this order
                </p>
              )}

              <div className="hidden px-5 pb-5 md:block">
                <Link
                  href="/checkout"
                  className="flex w-full justify-center rounded-md bg-purple-900 py-3.5 text-sm font-medium uppercase tracking-wide text-white hover:bg-purple-800"
                >
                  Place order
                </Link>
              </div>
            </section>

            <p className="flex items-center gap-2 px-4 py-4 text-xs text-neutral-500 md:px-1">
              <ShieldCheck size={18} className="shrink-0" />
              Safe and secure checkout
            </p>
          </aside>
        </div>
      </div>

      {/* Mobile: sticky order bar, sits above the bottom navigation */}
      <div className="sticky bottom-16 z-40 flex items-center justify-between gap-4 border-t border-neutral-200 bg-white px-4 py-3 md:hidden">
        <div>
          <p className="text-lg font-semibold leading-tight text-neutral-900">
            {formatPrice(total)}
          </p>
          <a href="#price-details" className="text-xs text-purple-800">
            View price details
          </a>
        </div>
        <Link
          href="/checkout"
          className="rounded-md bg-purple-900 px-10 py-3 text-sm font-medium text-white active:scale-95"
        >
          Place order
        </Link>
      </div>
    </div>
  );
}
