import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

const SHOP_LINKS = [
  { label: "All Products", href: "/products" },
  { label: "Gift Hampers", href: "/gift-hampers" },
  { label: "Occasions", href: "/occasions" },
  { label: "Bestsellers", href: "/collections/bestseller" },
];

// TODO: apne asli Facebook aur Instagram page ke link daalo
const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com/",
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#59168B] pb-16 text-white md:pb-0">
      <div className="mx-auto max-w-[100vw] px-4 pb-4 pt-10 sm:px-6 md:max-w-[95vw] lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr]">
          {/* Logo & Description */}
          <div>
            <Link
              href="/"
              className="inline-flex flex-col items-start leading-none"
            >
              <svg
                width={24}
                height={16}
                viewBox="0 0 26 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden
                className="ml-1"
              >
                <path d="M13 16C8 16 2 12 2 7a4 4 0 0 1 8 0c0 3-2 5-5 5" />
                <path d="M13 16c5 0 11-4 11-9a4 4 0 0 0-8 0c0 3 2 5 5 5" />
              </svg>
              <span className="text-[24px] font-bold tracking-tight">
                Surpriselly
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-purple-50">
              Thoughtfully curated gift hampers, flowers, cakes, and everyday
              surprises delivered with care.
            </p>

            {/* Social icons */}
            <div className="mt-4 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white hover:text-purple-600"
                >
                  <svg
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider">
              Shop
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-purple-50">
              {SHOP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Details */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider">
              Contact &amp; Details
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-purple-50">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>Jhansi, Uttar Pradesh, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <a href="tel:+919876543210" className="hover:underline">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <a
                  href="mailto:support@surpriselly.com"
                  className="hover:underline"
                >
                  support@surpriselly.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="shrink-0" />
                <span>Daily 9:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/25 pt-4 text-center text-xs text-purple-50">
          © 2026 Surpriselly. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
