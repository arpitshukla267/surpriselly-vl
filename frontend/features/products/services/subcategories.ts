import type { CategoryId } from "./categories";

export const SUBCATEGORIES = [
  {
    id: "chocolate-cakes",
    categoryId: "cakes",
    label: "Chocolate Cakes",
    href: "/cakes/chocolate-cakes",
  },
  {
    id: "fruit",
    categoryId: "cakes",
    label: "Fruit Cakes",
    href: "/cakes/fruit",
  },
  {
    id: "anniversary",
    categoryId: "cakes",
    label: "Anniversary",
    href: "/cakes/anniversary",
  },
  {
    id: "birthday",
    categoryId: "cakes",
    label: "Birthday",
    href: "/cakes/birthday",
  },
  {
    id: "bento",
    categoryId: "cakes",
    label: "Bento Cakes",
    href: "/cakes/bento",
  },
  {
    id: "photo",
    categoryId: "cakes",
    label: "Photo Cakes",
    href: "/cakes/photo",
  },
  {
    id: "new",
    categoryId: "cakes",
    label: "New Arrivals",
    href: "/cakes/new",
  },
  {
    id: "roses",
    categoryId: "flowers",
    label: "Roses",
    href: "/flowers/roses",
  },
  {
    id: "chocolate-boxes",
    categoryId: "chocolates",
    label: "Chocolate Boxes",
    href: "/chocolates/chocolate-boxes",
  },
  {
    id: "soft-toys",
    categoryId: "toys",
    label: "Soft Toys",
    href: "/toys/soft-toys",
  },
  {
    id: "bracelets",
    categoryId: "jewellery",
    label: "Bracelets",
    href: "/jewellery/bracelets",
  },
  {
    id: "pendants",
    categoryId: "jewellery",
    label: "Pendants",
    href: "/jewellery/pendants",
  },
  {
    id: "personalized-mugs",
    categoryId: "mugs",
    label: "Personalized Mugs",
    href: "/mugs/personalized-mugs",
  },
  {
    id: "fragrances",
    categoryId: "perfumes",
    label: "Fragrances",
    href: "/perfumes/fragrances",
  },
  {
    id: "chocolate-hampers",
    categoryId: "gift-hampers",
    label: "Chocolate Hampers",
    href: "/gift-hampers/chocolate-hampers",
  },
  {
    id: "dry-fruit-hampers",
    categoryId: "gift-hampers",
    label: "Dry Fruit Hampers",
    href: "/gift-hampers/dry-fruit-hampers",
  },
  {
    id: "self-care-hamper",
    categoryId: "self-care-hampers",
    label: "Self Care Hampers",
    href: "/self-care-hampers/self-care-hamper",
  },
  {
    id: "gourmet-hamper",
    categoryId: "gourmet-hampers",
    label: "Gourmet Hampers",
    href: "/gourmet-hampers/gourmet-hamper",
  },
  {
    id: "combo-hamper",
    categoryId: "gift-hampers",
    label: "Combo Hampers",
    href: "/gift-hampers/combo-hamper",
  },
  {
    id: "corporate-welcome-kits",
    categoryId: "corporate-gifts",
    label: "Welcome Kits",
    href: "/corporate-gifts/corporate-welcome-kits",
  },
] as const satisfies readonly {
  id: string;
  categoryId: CategoryId;
  label: string;
  href: string;
}[];

export type SubcategoryId = (typeof SUBCATEGORIES)[number]["id"];
