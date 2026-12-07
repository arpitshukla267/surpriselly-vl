export type Vendor = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  coverImage: string;
  location: string;
  href: string;
};

export const VENDORS: readonly Vendor[] = [
  {
    id: "surpriselly",
    slug: "surpriselly",
    name: "Surpriselly",
    tagline: "Curated luxury hampers, eco-friendly & festive gift boxes",
    coverImage: "/images/hero/hero_1.png",
    location: "Jhansi",
    href: "/store/surpriselly",
  },
  {
    id: "sweet-tooth",
    slug: "sweet-tooth",
    name: "Sweet Tooth",
    tagline: "Artisanal cakes, truffle desserts & gourmet chocolates",
    coverImage: "/images/products/hamper.webp",
    location: "Jhansi",
    href: "/store/sweet-tooth",
  },
  {
    id: "bloom-co",
    slug: "bloom-co",
    name: "Bloom Co",
    tagline: "Fresh hand-tied rose bouquets & floral arrangements",
    coverImage: "/images/hero/hero_1.png",
    location: "Jhansi",
    href: "/store/bloom-co",
  },
  {
    id: "cuddle-club",
    slug: "cuddle-club",
    name: "Cuddle Club",
    tagline: "Plush soft toys & heartwarming keepsakes",
    coverImage: "/images/products/hamper.webp",
    location: "Jhansi",
    href: "/store/cuddle-club",
  },
  {
    id: "bella",
    slug: "bella",
    name: "Bella",
    tagline: "Fine fragrances, jewellery & thoughtful gifts for her",
    coverImage: "/images/hero/hero_1.png",
    location: "Jhansi",
    href: "/store/bella",
  },
  {
    id: "giftify",
    slug: "giftify",
    name: "Giftify",
    tagline: "Personalized mugs, keepsakes & custom photo gifts",
    coverImage: "/images/products/hamper.webp",
    location: "Jhansi",
    href: "/store/giftify",
  },
  {
    id: "urban-edge",
    slug: "urban-edge",
    name: "Urban Edge",
    tagline: "Modern home decor, table lamps & lifestyle accents",
    coverImage: "/images/hero/hero_1.png",
    location: "Jhansi",
    href: "/store/urban-edge",
  },
] as const;

export function getVendorBySlug(slug: string): Vendor | undefined {
  return VENDORS.find((v) => v.slug === slug);
}
