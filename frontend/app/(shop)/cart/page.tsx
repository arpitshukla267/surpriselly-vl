"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/features/products/services/products";
import { useCatalog } from "@/features/products/components/CatalogProvider";

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

export default function CartPage() {
  const { cartItems, setCartQuantity } = useCatalog();
  const items = PRODUCTS.filter((product) => cartItems[product.id] > 0);
  const subtotal = items.reduce(
    (total, product) => total + product.price * cartItems[product.id],
    0,
  );

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-[1100px] px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple-700">
            Your selections
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            Shopping cart
          </h1>
        </header>

        {items.length === 0 ? (
          <section className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-neutral-950">
              Your cart is empty
            </h2>
            <p className="mt-2 text-neutral-600">
              Explore the catalog and find a thoughtful gift.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-800"
            >
              Browse products
            </Link>
          </section>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <ul className="space-y-4">
              {items.map((product) => (
                <li
                  key={product.id}
                  className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <Link
                    href={product.href}
                    className="relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl bg-rose-50 sm:h-28 sm:w-28"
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
                      href={product.href}
                      className="font-semibold text-neutral-950 hover:text-purple-800"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-sm text-neutral-500">
                      {product.subtitle}
                    </p>
                    <p className="mt-2 font-semibold text-neutral-900">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-full border border-neutral-200">
                      <button
                        type="button"
                        onClick={() =>
                          setCartQuantity(
                            product.id,
                            cartItems[product.id] - 1,
                          )
                        }
                        aria-label={`Decrease ${product.name} quantity`}
                        className="p-2 text-neutral-700 hover:text-purple-800"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="min-w-8 text-center text-sm font-medium">
                        {cartItems[product.id]}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCartQuantity(
                            product.id,
                            cartItems[product.id] + 1,
                          )
                        }
                        aria-label={`Increase ${product.name} quantity`}
                        className="p-2 text-neutral-700 hover:text-purple-800"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCartQuantity(product.id, 0)}
                      aria-label={`Remove ${product.name} from cart`}
                      className="rounded-full p-2 text-neutral-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-neutral-950">
                Order summary
              </h2>
              <div className="mt-5 flex justify-between border-t border-neutral-100 pt-4 text-sm">
                <span className="text-neutral-600">Subtotal</span>
                <span className="font-semibold text-neutral-950">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-3 text-xs leading-5 text-neutral-500">
                Delivery charges and availability are confirmed during checkout.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex w-full justify-center rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-800"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
