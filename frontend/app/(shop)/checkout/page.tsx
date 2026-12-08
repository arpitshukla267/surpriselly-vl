"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Wallet,
} from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

type StepId = 0 | 1 | 2 | 3;

const STEP_TITLES = [
  "Delivery address",
  "Delivery slot & gift note",
  "Payment method",
  "Review order",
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

const CARD =
  "overflow-hidden bg-white md:rounded-lg md:border md:border-neutral-200";
const FIELD =
  "mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-purple-800 focus:ring-2 focus:ring-purple-100";
const LABEL = "block text-xs text-neutral-600";
const PRIMARY =
  "w-full rounded-md bg-purple-900 px-10 py-3.5 text-sm font-medium uppercase tracking-wide text-white hover:bg-purple-800 active:scale-[0.99] sm:w-auto";

// Defined outside the page so inputs keep focus while typing
function Step({
  index,
  current,
  summary,
  onChange,
  children,
}: {
  index: number;
  current: number;
  summary?: string;
  onChange: () => void;
  children: ReactNode;
}) {
  const active = index === current;
  const done = index < current;

  return (
    <section className={CARD}>
      <div
        className={`flex items-center gap-3 px-4 py-3.5 sm:px-5 ${
          active ? "bg-purple-900 text-white" : "text-neutral-900"
        }`}
      >
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-medium ${
            active
              ? "bg-white text-purple-900"
              : "bg-neutral-100 text-purple-900"
          }`}
        >
          {index + 1}
        </span>

        <div className="min-w-0 flex-1">
          <h2
            className={`flex items-center gap-1.5 text-sm font-medium uppercase tracking-wide ${
              active ? "" : "text-neutral-500"
            }`}
          >
            {STEP_TITLES[index]}
            {done && <Check size={15} className="text-purple-900" />}
          </h2>
          {done && summary && (
            <p className="mt-0.5 truncate text-sm">{summary}</p>
          )}
        </div>

        {done && (
          <button
            type="button"
            onClick={onChange}
            className="shrink-0 rounded-md border border-neutral-200 px-4 py-1.5 text-xs font-medium uppercase text-purple-900 hover:border-purple-900"
          >
            Change
          </button>
        )}
      </div>

      {active && <div className="px-4 py-5 sm:px-5">{children}</div>}
    </section>
  );
}

function Option({
  name,
  checked,
  onSelect,
  title,
  subtitle,
  icon,
}: {
  name: string;
  checked: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
  icon?: ReactNode;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 px-4 py-3.5 ${
        checked ? "bg-purple-50/60" : "hover:bg-neutral-50"
      }`}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        className="h-4 w-4 shrink-0 accent-purple-900"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-neutral-900">{title}</span>
        <span className="block text-xs text-neutral-500">{subtitle}</span>
      </span>
      {icon}
    </label>
  );
}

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

  const count = items.reduce((sum, { qty }) => sum + qty, 0);

  const goTo = (target: StepId) => {
    setFormError("");
    setStep(target);
  };

  const errorBox = formError && (
    <p role="alert" className="mt-4 text-sm text-red-600">
      {formError}
    </p>
  );

  const continueButton = (
    <>
      {errorBox}
      <button
        type="button"
        onClick={validateAndNext}
        className={`mt-5 ${PRIMARY}`}
      >
        Continue
      </button>
    </>
  );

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
            Add a gift to your cart before checkout.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex rounded-md bg-purple-900 px-8 py-3 text-sm font-medium text-white hover:bg-purple-800"
          >
            Explore gifts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <div className="mx-auto max-w-[1150px] md:px-6 md:py-6">
        <h1 className="sr-only">Checkout</h1>

        <div className="grid items-start gap-2 md:gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-2 md:space-y-4">
            {/* 1. Address */}
            <Step
              index={0}
              current={step}
              summary={`${fullName}, ${street}, ${city} - ${pincode}`}
              onChange={() => goTo(0)}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={LABEL}>
                  Recipient name *
                  <input
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className={FIELD}
                  />
                </label>
                <label className={LABEL}>
                  Phone number *
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className={FIELD}
                  />
                </label>
                <label className={`${LABEL} sm:col-span-2`}>
                  Address *
                  <input
                    type="text"
                    autoComplete="street-address"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="House / flat, street and landmark"
                    className={FIELD}
                  />
                </label>
                <label className={LABEL}>
                  City *
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Your city"
                    className={FIELD}
                  />
                </label>
                <label className={LABEL}>
                  Pincode *
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Your pincode"
                    className={FIELD}
                  />
                </label>
                <label className={`${LABEL} sm:col-span-2`}>
                  Email (for order updates)
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className={FIELD}
                  />
                </label>
              </div>
              {continueButton}
            </Step>

            {/* 2. Delivery slot */}
            <Step
              index={1}
              current={step}
              summary={DELIVERY_SLOTS.find((s) => s.id === deliverySlot)?.title}
              onChange={() => goTo(1)}
            >
              <div className="divide-y divide-neutral-100 rounded-md border border-neutral-200">
                {DELIVERY_SLOTS.map((slot) => (
                  <Option
                    key={slot.id}
                    name="slot"
                    checked={deliverySlot === slot.id}
                    onSelect={() => setDeliverySlot(slot.id)}
                    title={slot.title}
                    subtitle={slot.subtitle}
                  />
                ))}
              </div>
              <label className={`${LABEL} mt-5`}>
                Gift card message (optional, free)
                <textarea
                  rows={3}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Your message"
                  className={FIELD}
                />
              </label>
              {continueButton}
            </Step>

            {/* 3. Payment */}
            <Step
              index={2}
              current={step}
              summary={
                PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.title
              }
              onChange={() => goTo(2)}
            >
              <div className="divide-y divide-neutral-100 rounded-md border border-neutral-200">
                {PAYMENT_METHODS.map(({ id, title, subtitle, icon: Icon }) => (
                  <Option
                    key={id}
                    name="payment"
                    checked={paymentMethod === id}
                    onSelect={() => setPaymentMethod(id)}
                    title={title}
                    subtitle={subtitle}
                    icon={
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        className="shrink-0 text-neutral-500"
                      />
                    }
                  />
                ))}
              </div>
              {paymentMethod === "upi" && (
                <label className={`${LABEL} mt-5`}>
                  UPI ID *
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="Your UPI ID"
                    className={FIELD}
                  />
                </label>
              )}
              {continueButton}
            </Step>

            {/* 4. Review */}
            <Step index={3} current={step} onChange={() => goTo(3)}>
              <ul className="divide-y divide-neutral-100">
                {items.map(({ product, qty }) => (
                  <li
                    key={product.id}
                    className="flex items-center gap-4 py-3 first:pt-0"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-neutral-50">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm">{product.name}</p>
                      <p className="text-xs text-neutral-500">Qty: {qty}</p>
                    </div>
                    <span className="text-sm font-medium">
                      {formatPrice(product.price * qty)}
                    </span>
                  </li>
                ))}
              </ul>

              {giftMessage && (
                <p className="mt-3 break-words rounded-md bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
                  Gift message: &ldquo;{giftMessage}&rdquo;
                </p>
              )}

              <button
                type="button"
                onClick={handlePlaceOrder}
                className={`mt-5 ${PRIMARY}`}
              >
                Place order · {formatPrice(total)}
              </button>
            </Step>
          </div>

          {/* Price details */}
          <aside className="lg:sticky lg:top-36">
            <section className={CARD}>
              <h2 className="border-b border-neutral-100 px-5 py-4 text-sm font-medium uppercase tracking-wide text-neutral-500">
                Price details
              </h2>
              <dl className="space-y-3 px-5 py-4 text-sm text-neutral-700">
                <div className="flex justify-between">
                  <dt>
                    Price ({count} item{count === 1 ? "" : "s"})
                  </dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Delivery charges</dt>
                  <dd className={deliveryFee === 0 ? "text-emerald-600" : ""}>
                    {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-dashed border-neutral-200 pt-3 text-base font-semibold text-neutral-900">
                  <dt>Total payable</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
            </section>

            <p className="flex items-center gap-2 px-4 py-4 text-xs text-neutral-500 md:px-1">
              <ShieldCheck size={18} className="shrink-0" />
              Safe and secure checkout
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
