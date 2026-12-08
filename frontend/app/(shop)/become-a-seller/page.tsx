"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  PackageCheck,
  Store,
  Truck,
  ArrowRight,
} from "lucide-react";

const BENEFITS = [
  {
    icon: Store,
    title: "Dedicated Storefront",
    description:
      "Get your own branded store page to showcase hampers, cakes, flowers, and custom gifts.",
  },
  {
    icon: Truck,
    title: "Same-Day Local Delivery",
    description:
      "Reach customers looking for fast, reliable gifting across Jhansi and nearby areas.",
  },
  {
    icon: PackageCheck,
    title: "Simple Order Management",
    description:
      "Zero listing fees to get started, transparent payouts, and direct order notifications.",
  },
];

const FIELD =
  "mt-2 w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-purple-700 focus:ring-4 focus:ring-purple-100";

const LABEL = "block text-sm font-normal text-neutral-700";

export default function BecomeASellerPage() {
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Jhansi");
  const [category, setCategory] = useState("gift-hampers");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="mx-auto max-w-[100vw] bg-white px-5 py-12 text-neutral-900 sm:px-6 md:max-w-[90vw] lg:px-10 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
        {/* Left: Pitch & Benefits */}
        <div>
          <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
            Grow your gifting business with{" "}
            <span className="text-purple-700">Surpriselly.</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-500">
            Join local bakeries, florists, hamper curators, and artisanal gift
            makers delivering memorable moments every day.
          </p>

          <div className="mt-10 grid gap-7">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-700">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <h2 className="text-base font-medium text-neutral-900">
                    {title}
                  </h2>
                  <p className="mt-1 max-w-sm text-sm leading-relaxed text-neutral-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Application Form */}
        <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-[0_8px_40px_-16px_rgba(0,0,0,0.12)] sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 size={28} />
              </span>
              <h2 className="mt-4 text-2xl font-medium text-neutral-900">
                Application received!
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm text-neutral-600">
                Thank you,{" "}
                <span className="text-neutral-900">
                  {ownerName || "Partner"}
                </span>
                . Our onboarding team will reach out to{" "}
                <span className="text-neutral-900">{phone || email}</span>{" "}
                within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setBusinessName("");
                  setOwnerName("");
                  setPhone("");
                  setEmail("");
                  setNotes("");
                }}
                className="mt-6 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-normal text-neutral-900 hover:border-purple-900 hover:text-purple-900"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-medium text-neutral-900 sm:text-2xl">
                Seller Registration
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Share a few details about your store to get started.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="seller-business" className={LABEL}>
                      Store / Business Name
                    </label>
                    <input
                      id="seller-business"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Your business name"
                      className={FIELD}
                    />
                  </div>

                  <div>
                    <label htmlFor="seller-owner" className={LABEL}>
                      Your Name
                    </label>
                    <input
                      id="seller-owner"
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Your name"
                      className={FIELD}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="seller-phone" className={LABEL}>
                      Phone Number
                    </label>
                    <input
                      id="seller-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone number"
                      className={FIELD}
                    />
                  </div>

                  <div>
                    <label htmlFor="seller-email" className={LABEL}>
                      Email Address
                    </label>
                    <input
                      id="seller-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className={FIELD}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="seller-city" className={LABEL}>
                      City
                    </label>
                    <input
                      id="seller-city"
                      type="text"
                      required
                      value={city}
                      placeholder="Your city"
                      onChange={(e) => setCity(e.target.value)}
                      className={FIELD}
                    />
                  </div>

                  <div>
                    <label htmlFor="seller-category" className={LABEL}>
                      Primary Category
                    </label>
                    <select
                      id="seller-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={FIELD}
                    >
                      <option value="gift-hampers">Gift Hampers</option>
                      <option value="cakes">Cakes &amp; Bakery</option>
                      <option value="flowers">Flowers &amp; Plants</option>
                      <option value="personalized">Personalized Gifts</option>
                      <option value="chocolates">
                        Chocolates &amp; Sweets
                      </option>
                      <option value="corporate">Corporate Gifting</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="seller-notes" className={LABEL}>
                    Tell us about your products (optional)
                  </label>
                  <textarea
                    id="seller-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Your products"
                    className={FIELD}
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-900 px-6 py-3.5 text-sm font-normal text-white transition-colors hover:bg-purple-800 active:scale-[0.99]"
                >
                  Apply to Become a Seller
                  <ArrowRight size={16} />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
