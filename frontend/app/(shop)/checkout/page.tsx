"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CreditCard,
  Gift,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Wallet,
} from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

type StepId = 0 | 1 | 2 | 3;

const STEPS = [
  { id: 0 as StepId, label: "Address", icon: MapPin },
  { id: 1 as StepId, label: "Delivery", icon: CalendarDays },
  { id: 2 as StepId, label: "Payment", icon: CreditCard },
  { id: 3 as StepId, label: "Review", icon: ShieldCheck },
];

const DELIVERY_SLOTS = [
  {
    id: "express",
    title: "Express Same-Day (2–4 hrs)",
    subtitle: "Delivered today across Jhansi",
  },
  {
    id: "morning",
    title: "Tomorrow Morning (9 AM – 12 PM)",
    subtitle: "Ideal for birthdays & surprises",
  },
  {
    id: "evening",
    title: "Tomorrow Evening (5 PM – 8 PM)",
    subtitle: "Scheduled doorstep delivery",
  },
];

const PAYMENT_METHODS = [
  {
    id: "upi",
    title: "UPI (GPay / PhonePe / Paytm)",
    subtitle: "Instant & zero convenience fee",
    icon: Smartphone,
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    subtitle: "Visa, Mastercard, RuPay",
    icon: CreditCard,
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    subtitle: "Pay when your hamper arrives",
    icon: Wallet,
  },
] as const;

const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, products, setCartQuantity } = useCatalog();

  const items = useMemo(
    () =>
      Object.entries(cartItems)
        .filter(([, qty]) => qty > 0)
        .flatMap(([id, qty]) => {
          const product = products.find((p) => p.id === id);
          return product ? [{ product, qty }] : [];
        }),
    [cartItems, products],
  );

  const subtotal = items.reduce(
    (sum, { product, qty }) => sum + product.price * qty,
    0,
  );
  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 49;
  const total = subtotal + deliveryFee;

  const [step, setStep] = useState<StepId>(0);
  const [formError, setFormError] = useState("");

  // Step 1: Address
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("Jhansi");
  const [pincode, setPincode] = useState("284001");

  // Step 2: Delivery & Gift Note
  const [deliverySlot, setDeliverySlot] = useState(DELIVERY_SLOTS[0].id);
  const [giftMessage, setGiftMessage] = useState("");

  // Step 3: Payment
  const [paymentMethod, setPaymentMethod] =
    useState<(typeof PAYMENT_METHODS)[number]["id"]>("upi");
  const [upiId, setUpiId] = useState("");

  const validateAndNext = () => {
    setFormError("");
    if (step === 0) {
      if (
        !fullName.trim() ||
        !phone.trim() ||
        !street.trim() ||
        !city.trim() ||
        !pincode.trim()
      ) {
        setFormError("Please complete all required address fields.");
        return;
      }
    }
    if (step === 2 && paymentMethod === "upi" && !upiId.trim()) {
      setFormError("Please enter your UPI ID to continue.");
      return;
    }
    setStep((prev) => Math.min(3, prev + 1) as StepId);
  };

  const handlePlaceOrder = () => {
    items.forEach(({ product }) => setCartQuantity(product.id, 0));
    router.push("/checkout/success");
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center bg-white px-4 py-16 text-center text-neutral-900">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-purple-900">
          <ShoppingBag size={28} />
        </span>
        <h1 className="mt-4 text-2xl font-semibold text-neutral-950 sm:text-3xl">
          Your cart is empty
        </h1>
        <p className="mt-2 max-w-sm text-sm text-neutral-600">
          Add a gift hamper or cake to your cart before proceeding to checkout.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-purple-900 px-6 py-3 text-sm font-medium text-white hover:bg-purple-800"
        >
          Explore Gifts
          <ArrowRight size={16} />
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[100vw] bg-white px-4 py-8 text-neutral-900 sm:px-6 md:max-w-[95vw] lg:px-10 lg:py-12">
      <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
        Checkout
      </h1>

      {/* Stepper */}
      <nav aria-label="Checkout steps" className="mt-6">
        <ol className="grid grid-cols-4 gap-2 sm:gap-4">
          {STEPS.map(({ id, label, icon: Icon }) => {
            const isCompleted = id < step;
            const isCurrent = id === step;
            return (
              <li key={label}>
                <button
                  type="button"
                  disabled={id > step}
                  onClick={() => {
                    if (id < step) {
                      setFormError("");
                      setStep(id);
                    }
                  }}
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl border px-2 py-2.5 text-xs font-medium transition-colors sm:justify-start sm:px-4 sm:py-3 sm:text-sm ${
                    isCurrent
                      ? "border-purple-900 bg-purple-50 text-purple-950"
                      : isCompleted
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-neutral-200 bg-white text-neutral-400"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                      isCurrent
                        ? "bg-purple-900 text-white"
                        : isCompleted
                          ? "bg-emerald-600 text-white"
                          : "bg-neutral-100 text-neutral-500"
                    }`}
                  >
                    {isCompleted ? <Check size={14} /> : <Icon size={13} />}
                  </span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start">
        {/* Left: Wizard Step Card */}
        <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">
          {formError && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
            >
              {formError}
            </div>
          )}

          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-neutral-950 sm:text-xl">
                1. Delivery Address
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    Recipient Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Priya Verma"
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700">
                  Email (for order updates)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700">
                  House / Flat, Street &amp; Landmark *
                </label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="42 Civil Lines, near Elite Chauraha"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    City *
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-neutral-950 sm:text-xl">
                2. Delivery Slot &amp; Gift Note
              </h2>

              <div className="space-y-3">
                {DELIVERY_SLOTS.map((slot) => {
                  const selected = deliverySlot === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setDeliverySlot(slot.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-purple-900 bg-purple-50/70"
                          : "border-neutral-200 hover:border-neutral-300"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-neutral-900">
                          {slot.title}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {slot.subtitle}
                        </p>
                      </div>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          selected
                            ? "border-purple-900 bg-purple-900 text-white"
                            : "border-neutral-300"
                        }`}
                      >
                        {selected && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-neutral-700">
                  <Gift size={14} className="text-purple-800" />
                  Complimentary Gift Card Message (optional)
                </label>
                <textarea
                  rows={3}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Write a warm note to include with your gift..."
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-neutral-950 sm:text-xl">
                3. Payment Method
              </h2>

              <div className="space-y-3">
                {PAYMENT_METHODS.map(({ id, title, subtitle, icon: Icon }) => {
                  const selected = paymentMethod === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-purple-900 bg-purple-50/70"
                          : "border-neutral-200 hover:border-neutral-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-purple-900 shadow-xs">
                          <Icon size={18} />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">
                            {title}
                          </p>
                          <p className="text-xs text-neutral-500">{subtitle}</p>
                        </div>
                      </div>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          selected
                            ? "border-purple-900 bg-purple-900 text-white"
                            : "border-neutral-300"
                        }`}
                      >
                        {selected && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === "upi" && (
                <div>
                  <label className="block text-xs font-medium text-neutral-700">
                    UPI ID *
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okaxis"
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none focus:border-purple-900 focus:bg-white"
                  />
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-neutral-950 sm:text-xl">
                4. Review &amp; Confirm Order
              </h2>

              <div className="grid gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Deliver To
                  </p>
                  <p className="mt-1 font-medium text-neutral-900">{fullName}</p>
                  <p className="text-neutral-600">{street}</p>
                  <p className="text-neutral-600">
                    {city} - {pincode}
                  </p>
                  <p className="text-neutral-600">{phone}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Slot &amp; Payment
                  </p>
                  <p className="mt-1 font-medium text-neutral-900">
                    {DELIVERY_SLOTS.find((s) => s.id === deliverySlot)?.title}
                  </p>
                  <p className="mt-1 text-neutral-600">
                    Payment:{" "}
                    {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.title}
                  </p>
                  {giftMessage && (
                    <p className="mt-1 italic text-neutral-600">
                      &ldquo;{giftMessage}&rdquo;
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Wizard Navigation Buttons */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-neutral-100 pt-5">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setFormError("");
                  setStep((prev) => Math.max(0, prev - 1) as StepId);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-800 hover:border-neutral-900"
              >
                <ArrowLeft size={15} />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={validateAndNext}
                className="inline-flex items-center gap-2 rounded-full bg-purple-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-purple-800"
              >
                Continue
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Place Order ({formatPrice(total)})
                <Check size={16} />
              </button>
            )}
          </div>
        </section>

        {/* Right: Order Summary */}
        <aside className="rounded-3xl border border-neutral-200 bg-neutral-50/70 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-neutral-950 sm:text-lg">
            Order Summary ({items.reduce((s, i) => s + i.qty, 0)})
          </h2>

          <ul className="mt-4 divide-y divide-neutral-200">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="flex items-center gap-3 py-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-neutral-900">
                    {product.name}
                  </p>
                  <p className="text-xs text-neutral-500">Qty: {qty}</p>
                </div>
                <span className="text-sm font-semibold text-neutral-900">
                  {formatPrice(product.price * qty)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-neutral-200 pt-4 text-sm">
            <div className="flex justify-between text-neutral-600">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-neutral-600">
              <dt>Delivery</dt>
              <dd className={deliveryFee === 0 ? "font-medium text-emerald-700" : ""}>
                {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-neutral-200 pt-2 text-base font-semibold text-neutral-950">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
