export const PRODUCT_ATTRIBUTES = {
  occasion: {
    label: "Occasion",
    filterable: true,
    values: [
      {
        id: "birthday",
        label: "Birthday",
        href: "/occasions/birthday",
        image: "/occasions/birthday.png",
      },
      {
        id: "anniversary",
        label: "Anniversary",
        href: "/occasions/anniversary",
        image: "/occasions/anniversary.png",
      },
      {
        id: "congratulations",
        label: "Congratulations",
        href: "/occasions/congratulations",
        image: "/occasions/congratulations.png",
      },
      {
        id: "festive",
        label: "Festive",
        href: "/occasions/festive",
        image: "/occasions/festive.png",
      },
      {
        id: "corporate",
        label: "Corporate",
        href: "/occasions/corporate",
        image: "/occasions/corporate.png",
      },
      {
        id: "self-care",
        label: "Self Care",
        href: "/occasions/self-care",
        image: "/occasions/self-care.png",
      },
      {
        id: "kids",
        label: "Kids",
        href: "/occasions/kids",
        image: "/occasions/kids.png",
      },
      {
        id: "thank-you",
        label: "Thank You",
        href: "/occasions/thank-you",
        image: "/occasions/thank-you.png",
      },
      {
        id: "wedding",
        label: "Wedding",
        href: "/occasions/wedding",
        image: "/occasions/wedding.png",
      },
    ],
  },
  recipient: {
    label: "Recipient",
    filterable: true,
    values: [
      { id: "for-him", label: "For Him", href: "/products?recipient=for-him" },
      {
        id: "for-her",
        label: "For Her",
        href: "/products?recipient=for-her",
      },
      {
        id: "for-kids",
        label: "For Kids",
        href: "/products?recipient=for-kids",
      },
    ],
  },
  productType: {
    label: "Product Type",
    filterable: true,
    values: [
      { id: "hamper", label: "Hamper" },
      { id: "single-gift", label: "Single Gift" },
      { id: "personalized", label: "Personalized Gift" },
      { id: "experience", label: "Experience" },
    ],
  },
  delivery: {
    label: "Delivery",
    filterable: true,
    values: [
      { id: "same-day", label: "Same Day" },
      { id: "scheduled", label: "Scheduled" },
    ],
  },
} as const;

export type ProductAttributeId = keyof typeof PRODUCT_ATTRIBUTES;
export type ProductAttributeValueId = {
  [K in ProductAttributeId]: (typeof PRODUCT_ATTRIBUTES)[K]["values"][number]["id"];
}[ProductAttributeId];

export const PRICE_OPTIONS = [
  { label: "Any price", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Under ₹500", min: 0, max: 499 },
  { label: "₹500 – ₹800", min: 500, max: 800 },
  { label: "Above ₹800", min: 801, max: Number.POSITIVE_INFINITY },
] as const;

export const RATING_OPTIONS = [
  { label: "Any", value: 0 },
  { label: "4★ & Above", value: 4 },
  { label: "4.5★ & Above", value: 4.5 },
] as const;

export const SORT_OPTIONS = [
  { label: "Popular", value: "popular" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating", value: "rating" },
] as const;

export const PRODUCT_COLLECTIONS = {
  bestseller: {
    label: "Bestselling Hampers",
    description: "Our most loved hampers, handpicked for every special moment.",
    href: "/collections/bestseller",
  },
  trending: {
    label: "Trending Gifts",
    description: "Popular gifts shoppers are loving right now.",
    href: "/collections/trending",
  },
  essentials: {
    label: "Gift Shop Essentials",
    description:
      "Hampers, gifts and everyday essentials — delivered the same day in your city.",
    href: "/collections/essentials",
  },
} as const;

export type ProductCollectionId = keyof typeof PRODUCT_COLLECTIONS;

export function isProductCollectionId(
  value: string,
): value is ProductCollectionId {
  return Object.prototype.hasOwnProperty.call(PRODUCT_COLLECTIONS, value);
}
