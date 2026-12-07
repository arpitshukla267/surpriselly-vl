import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  ClipboardList,
  Info,
  MapPin,
  MessageSquarePlus,
  Star,
  Truck,
} from "lucide-react";
import { notFound } from "next/navigation";
import Collapsible from "@/components/product/Collapsible";
import EndlessRecommendations from "@/components/product/EndlessRecommendations";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchaseActions from "@/components/product/ProductPurchaseActions";
import ScrollRow from "@/components/ui/ScrollRow";
import { PRODUCT_ATTRIBUTES } from "@/features/products/services/attributes";
import { CATEGORIES } from "@/features/products/services/categories";
import { PRODUCTS } from "@/features/products/services/products";
import { SUBCATEGORIES } from "@/features/products/services/subcategories";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  timeAgo: string; // e.g. "5 days ago"
  occasion?: string;
  city?: string;
};

/* Edit these to match your real offers, or empty the array to hide the section. */
const OFFERS: { brand: string; text: string }[] = [
  {
    brand: "Paytm",
    text: "Get cashback up to ₹300 on a minimum transaction of ₹799",
  },
  {
    brand: "Airtel",
    text: "Flat 10% off up to ₹200 on a minimum transaction of ₹999",
  },
];

function findProduct(slug: string) {
  return PRODUCTS.find((item) => item.id === slug);
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);

  return {
    title: product
      ? `${product.name} | Surpriselly`
      : "Product not found | Surpriselly",
    description: product
      ? `${product.name} — thoughtfully selected gifts for every occasion.`
      : "Explore thoughtful gifts from Surpriselly.",
  };
}

/* ---------- server actions (no client JS needed) ---------- */

async function submitReviewAction(formData: FormData) {
  "use server";
  const review = {
    productId: String(formData.get("productId") ?? ""),
    name: String(formData.get("name") ?? "").trim(),
    rating: Number(formData.get("rating") ?? 0),
    comment: String(formData.get("comment") ?? "").trim(),
    occasion: String(formData.get("occasion") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
  };
  if (!review.name || !review.comment || review.rating < 1) return;
  // TODO: save to your database / API, then revalidatePath(`/products/${review.productId}`)
  console.info("new review:", review);
}

/* ---------- helpers ---------- */

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={
            n <= Math.round(value)
              ? "fill-amber-500 text-amber-500"
              : "fill-neutral-200 text-neutral-200"
          }
        />
      ))}
    </span>
  );
}

function Accordion({
  icon,
  title,
  children,
  defaultOpen = false,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      className="border-b border-neutral-200"
      buttonClassName="py-4 text-base font-medium text-neutral-900"
      panelClassName="pb-5 pl-9 pr-2 text-sm leading-6 text-neutral-700"
      summary={
        <>
          <span className="text-purple-800">{icon}</span>
          {title}
        </>
      }
    >
      {children}
    </Collapsible>
  );
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-purple-700 focus:ring-2 focus:ring-purple-200";

/* ---------- page ---------- */

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const category = CATEGORIES.find((item) => item.id === product.categoryId);
  const subcategory = SUBCATEGORIES.find(
    (item) => item.id === product.subcategoryId,
  );
  const images = [product.image, ...(product.images ?? [])];
  const occasions = PRODUCT_ATTRIBUTES.occasion.values.filter((occasion) =>
    product.attributes.occasion?.some((value) => value === occasion.id),
  );
  const recipients = PRODUCT_ATTRIBUTES.recipient.values.filter((recipient) =>
    product.attributes.recipient?.some((value) => value === recipient.id),
  );
  const delivery = PRODUCT_ATTRIBUTES.delivery.values.find((option) =>
    product.attributes.delivery?.includes(option.id),
  );
  const productTypes = PRODUCT_ATTRIBUTES.productType.values.filter((type) =>
    product.attributes.productType?.some((value) => value === type.id),
  );
  const relatedProducts = PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      (item.categoryId === product.categoryId ||
        item.additionalCategoryIds?.includes(product.categoryId)),
  ).slice(0, 8);
  const fallbackRelatedProducts = PRODUCTS.filter(
    (item) => item.id !== product.id && item.collections.includes("trending"),
  ).slice(0, 8);
  const recommendations =
    relatedProducts.length > 0 ? relatedProducts : fallbackRelatedProducts;

  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  // Shows automatically if your product data gets a `reviewList` field.
  const reviewList = (product as { reviewList?: Review[] }).reviewList ?? [];

  return (
    <main className="min-h-screen bg-[#F7F5EF] pb-20">
      {/* star picker: radios in 5..1 order + row-reverse so hover/checked fills lower stars */}
      <style>{`
        .purple-scroll{scrollbar-width:thin;scrollbar-color:#d8b4fe transparent}
        .purple-scroll::-webkit-scrollbar{width:4px}
        .purple-scroll::-webkit-scrollbar-track{background:transparent}
        .purple-scroll::-webkit-scrollbar-thumb{background:#d8b4fe;border-radius:9999px}
        .purple-scroll::-webkit-scrollbar-thumb:hover{background:#c084fc}
        .star-rating{display:flex;flex-direction:row-reverse;justify-content:flex-end;gap:2px}
        .star-rating input{position:absolute;opacity:0;pointer-events:none}
        .star-rating label{cursor:pointer;color:#d4d4d4;line-height:0}
        .star-rating input:checked ~ label,
        .star-rating label:hover,
        .star-rating label:hover ~ label{color:#f59e0b}
        .star-rating input:focus-visible + label{outline:2px solid #6b21a8;outline-offset:2px;border-radius:4px}
      `}</style>

      <div className="mx-auto w-full max-w-[100vw] md:max-w-[90vw] pt-0 lg:pt-8">

        {/* Hero */}
        <section className="grid grid-cols-1 gap-6 border border-neutral-200 bg-white pt-12 p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-10">
          <div>
            <ProductGallery
              key={product.id}
              name={product.name}
              images={images}
              bestseller={product.collections.includes("bestseller")}
            />
          </div>

          {/* Right box: height follows the image column on desktop.
              Content scrolls; action buttons stay pinned at the bottom. */}
          <div className="relative lg:min-h-[620px]">
            <div className="flex flex-col lg:absolute lg:inset-0">
              {/* Scrollable content */}
              <div className="flex-1 purple-scroll scroll-smooth lg:overflow-y-auto lg:pr-3">
                <div className="flex items-start justify-between gap-4">
                  <h1 className="text-2xl font-semibold leading-tight text-neutral-950 sm:text-3xl">
                    {product.name}
                  </h1>
                  <a
                    href="#reviews"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm hover:border-purple-300"
                  >
                    <Star size={15} className="fill-amber-500 text-amber-500" />
                    {product.rating}
                    <span className="h-4 w-px bg-neutral-300" />
                    {product.reviews.toLocaleString("en-IN")}
                  </a>
                </div>

                {delivery && (
                  <span className="mt-3 inline-flex items-center gap-2 rounded bg-emerald-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    {delivery.label}
                    <Truck size={15} />
                  </span>
                )}

                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-semibold text-neutral-950">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  {discountPercent > 0 && (
                    <>
                      <span className="text-xl text-neutral-400 line-through">
                        ₹{product.originalPrice.toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm font-semibold text-emerald-700">
                        {discountPercent}% OFF
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1 text-xs text-neutral-500">
                  Inclusive of all taxes
                </p>

                {/* Delivery preference */}
                <div className="mt-6 border-t border-neutral-200 pt-6">
                  <h2 className="text-lg font-semibold text-neutral-950">
                    Choose Delivery Preference
                  </h2>
                  <p className="mt-3 flex items-center gap-2 text-base text-neutral-800">
                    <MapPin size={18} className="text-purple-800" />
                    Delivery Location
                  </p>
                  <div className="mt-3 flex overflow-hidden rounded-lg border border-neutral-200 focus-within:border-purple-700 focus-within:ring-2 focus-within:ring-purple-200">
                    <span className="flex items-center border-r border-neutral-200 px-4 text-sm font-medium text-neutral-800">
                      IND
                    </span>
                    <input
                      type="text"
                      placeholder="Enter pincode, locality, etc"
                      aria-label="Delivery location"
                      className="w-full px-4 py-3.5 text-sm outline-none placeholder:text-neutral-400"
                    />
                  </div>
                  <p className="mt-2 text-xs text-neutral-500">
                    Earliest delivery: {product.deliveryLabel}. Availability
                    depends on your location and stock.
                  </p>
                </div>

                {/* Offers */}
                {OFFERS.length > 0 && (
                  <div className="mt-6 border-t border-neutral-200 pt-6">
                    <h2 className="text-lg font-semibold text-neutral-950">
                      Offers Available
                    </h2>
                    <ul className="mt-4 flex snap-x gap-4 overflow-x-auto pb-2">
                      {OFFERS.map((offer) => (
                        <li
                          key={offer.brand}
                          className="min-w-[240px] flex-1 snap-start rounded-lg border border-neutral-200 bg-white p-4"
                        >
                          <p className="text-sm font-bold text-purple-800">
                            {offer.brand}
                          </p>
                          <p className="mt-1 text-sm leading-5 text-neutral-700">
                            {offer.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* About the product */}
                <div className="mt-6 border-t border-neutral-200 pt-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold text-neutral-950">
                      About the product
                    </h2>
                    <span className="text-xs text-neutral-500">
                      {product.id}
                    </span>
                  </div>

                  <div className="mt-2">
                    <Accordion
                      icon={<Info size={20} />}
                      title="Description"
                      defaultOpen
                    >
                      <p>
                        A thoughtfully selected {product.name.toLowerCase()} for
                        meaningful gifting.
                      </p>
                      <p className="mt-3 font-medium text-neutral-900">
                        What&apos;s included
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5">
                        {product.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </Accordion>

                    <Accordion
                      icon={<ClipboardList size={20} />}
                      title="Product details"
                    >
                      <dl className="divide-y divide-neutral-100">
                        <div className="flex justify-between gap-4 py-2">
                          <dt className="text-neutral-500">Brand</dt>
                          <dd className="text-right font-medium text-neutral-900">
                            {product.brand}
                          </dd>
                        </div>
                        {productTypes.map((type) => (
                          <div
                            key={type.id}
                            className="flex justify-between gap-4 py-2"
                          >
                            <dt className="text-neutral-500">Product type</dt>
                            <dd className="text-right font-medium text-neutral-900">
                              {type.label}
                            </dd>
                          </div>
                        ))}
                        {category && (
                          <div className="flex justify-between gap-4 py-2">
                            <dt className="text-neutral-500">Category</dt>
                            <dd className="text-right font-medium text-neutral-900">
                              {category.label}
                            </dd>
                          </div>
                        )}
                        {occasions.length > 0 && (
                          <div className="flex justify-between gap-4 py-2">
                            <dt className="text-neutral-500">Occasions</dt>
                            <dd className="text-right font-medium text-neutral-900">
                              {occasions.map((o) => o.label).join(", ")}
                            </dd>
                          </div>
                        )}
                        {recipients.length > 0 && (
                          <div className="flex justify-between gap-4 py-2">
                            <dt className="text-neutral-500">Great for</dt>
                            <dd className="text-right font-medium text-neutral-900">
                              {recipients.map((r) => r.label).join(", ")}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </Accordion>

                    <Accordion icon={<Truck size={20} />} title="Delivery Info">
                      <p>
                        Earliest delivery: {product.deliveryLabel}
                        {delivery ? ` (${delivery.label.toLowerCase()})` : ""}.
                      </p>
                      <p className="mt-2 text-neutral-500">
                        Availability depends on your delivery location and
                        stock.
                      </p>
                    </Accordion>
                  </div>
                </div>
              </div>

              {/* Pinned actions: bottom edge lines up with the image section */}
              <div className="sticky bottom-4 z-10 shrink-0 border-t border-neutral-200 bg-white pt-4 lg:static">
                <ProductPurchaseActions productId={product.id} />
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section
          id="reviews"
          className="mt-12 rounded-3xl border border-purple-100 bg-purple-50/60 p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-neutral-950">
                Customer Reviews
              </h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-neutral-600">
                <Stars value={product.rating} size={15} />
                {product.rating} · {product.reviews.toLocaleString("en-IN")}{" "}
                ratings
              </p>
            </div>
            {reviewList.length > 0 && (
              <Link
                href={`/products/${product.id}/reviews`}
                className="inline-flex items-center gap-1 rounded-lg border border-purple-800 px-4 py-2 text-sm font-medium text-purple-800 hover:bg-white"
              >
                Show All Reviews
                <ChevronRight size={16} />
              </Link>
            )}
          </div>

          {/* Write a review */}
          <Collapsible
            className="mt-5 rounded-2xl bg-white shadow-sm"
            buttonClassName="px-5 py-4 text-sm font-semibold text-purple-800"
            chevronSize={18}
            summary={
              <>
                <MessageSquarePlus size={18} />
                Write a review
              </>
            }
          >
            <form
              action={submitReviewAction}
              className="space-y-4 border-t border-neutral-100 p-5"
            >
              <input type="hidden" name="productId" value={product.id} />

              <div>
                <p className="text-sm font-medium text-neutral-800">
                  Your rating
                </p>
                <div
                  className="star-rating mt-2"
                  role="radiogroup"
                  aria-label="Rating"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <span key={n} className="contents">
                      <input
                        type="radio"
                        name="rating"
                        id={`rating-${n}`}
                        value={n}
                        required
                      />
                      <label
                        htmlFor={`rating-${n}`}
                        title={`${n} star${n > 1 ? "s" : ""}`}
                      >
                        <Star size={28} className="fill-current" />
                        <span className="sr-only">{n} stars</span>
                      </label>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="text-sm font-medium text-neutral-800">
                  Your name
                  <input name="name" required className={inputClass} />
                </label>
                <label className="text-sm font-medium text-neutral-800">
                  Occasion (optional)
                  <input
                    name="occasion"
                    placeholder="e.g. Birthday"
                    className={inputClass}
                  />
                </label>
                <label className="text-sm font-medium text-neutral-800">
                  City (optional)
                  <input
                    name="city"
                    placeholder="e.g. Jhansi"
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-neutral-800">
                Your review
                <textarea
                  name="comment"
                  required
                  rows={4}
                  placeholder="How was the gift, packaging and delivery?"
                  className={inputClass}
                />
              </label>

              <button
                type="submit"
                className="rounded-xl bg-purple-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700 focus-visible:ring-offset-2"
              >
                Submit review
              </button>
            </form>
          </Collapsible>

          {reviewList.length === 0 ? (
            <div className="mt-5 rounded-2xl bg-white px-6 py-10 text-center text-sm text-neutral-600">
              No written reviews yet. Be the first to share how it went.
            </div>
          ) : (
            <ul className="mt-5 flex snap-x gap-4 overflow-x-auto pb-2">
              {reviewList.map((review) => (
                <li
                  key={review.id}
                  className="flex min-h-[200px] w-[300px] shrink-0 snap-start flex-col rounded-2xl bg-white p-4 sm:w-[360px]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-800 text-sm font-semibold text-white">
                      {initials(review.author)}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">
                        {review.author}
                        <span className="ml-2 text-xs font-normal text-neutral-500">
                          • {review.timeAgo}
                        </span>
                      </p>
                      <Stars value={review.rating} size={14} />
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-700">
                    {review.comment}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {review.occasion && (
                      <span className="rounded bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600">
                        Occasion: {review.occasion}
                      </span>
                    )}
                    {review.city && (
                      <span className="rounded bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600">
                        City: {review.city}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* You may also like */}
        <EndlessRecommendations
          currentProductId={product.id}
          categoryId={product.categoryId}
        />
      </div>
    </main>
  );
}
