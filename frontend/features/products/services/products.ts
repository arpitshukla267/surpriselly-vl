import type { CategoryId } from "./categories";
import type {
  ProductAttributeId,
  ProductAttributeValueId,
  ProductCollectionId,
} from "./attributes";
import type { SubcategoryId } from "./subcategories";

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  items: readonly string[];
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  brand: string;
  categoryId: CategoryId;
  additionalCategoryIds?: readonly CategoryId[];
  subcategoryId?: SubcategoryId;
  attributes: Partial<
    Record<ProductAttributeId, readonly ProductAttributeValueId[]>
  >;
  collections: readonly ProductCollectionId[];
  image: string;
  images?: readonly string[];
  href: string;
  deliveryLabel: string;
  stock?: number; // bacha hua stock
};

const DEFAULT_PRODUCT_IMAGE = "/images/products/hamper.webp";

export const PRODUCTS: readonly Product[] = [
  {
    id: "choc-truffle-cake",
    name: "Chocolate Truffle Cake",
    subtitle: "500 g",
    items: ["Chocolate", "500 g", "Gift Box"],
    price: 699,
    originalPrice: 899,
    rating: 4.8,
    reviews: 2100,
    brand: "Sweet Tooth",
    categoryId: "cakes",
    subcategoryId: "chocolate-cakes",
    attributes: {
      occasion: ["birthday", "anniversary", "congratulations"],
      recipient: ["for-him", "for-her", "for-kids"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["trending", "essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/chocolate-truffle-cake",
    deliveryLabel: "Today",
  },
  {
    id: "red-rose-bouquet",
    name: "Red Rose Bouquet",
    subtitle: "12 Roses",
    items: ["12 Roses", "Fresh Flowers", "Gift Wrap"],
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviews: 1400,
    brand: "Bloom Co",
    categoryId: "flowers",
    subcategoryId: "roses",
    attributes: {
      occasion: ["birthday", "anniversary", "thank-you"],
      recipient: ["for-him", "for-her"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["trending"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/red-rose-bouquet",
    deliveryLabel: "Today",
  },
  {
    id: "soft-teddy-bear",
    name: "Soft Teddy Bear (12 inch)",
    subtitle: "12 inch",
    items: ["Plush", "Soft Fur", "Gift Wrap"],
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviews: 3200,
    brand: "Cuddle Club",
    categoryId: "toys",
    subcategoryId: "soft-toys",
    attributes: {
      occasion: ["birthday", "kids"],
      recipient: ["for-her", "for-kids"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["trending", "essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/soft-teddy-bear",
    deliveryLabel: "Today",
  },
  {
    id: "perfume-for-her",
    name: "Perfume for Her",
    subtitle: "50 ml",
    items: ["50 ml", "Long Lasting", "Gift Box"],
    price: 899,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 760,
    brand: "Bella",
    categoryId: "perfumes",
    subcategoryId: "fragrances",
    attributes: {
      occasion: ["birthday", "anniversary", "thank-you"],
      recipient: ["for-her"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["trending", "essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/perfume-for-her",
    deliveryLabel: "Today",
  },
  {
    id: "assorted-chocolate-box",
    name: "Assorted Chocolate Box",
    subtitle: "12 pcs",
    items: ["12 pcs", "Assorted", "Gift Box"],
    price: 499,
    originalPrice: 649,
    rating: 4.7,
    reviews: 980,
    brand: "Sweet Tooth",
    categoryId: "chocolates",
    subcategoryId: "chocolate-boxes",
    attributes: {
      occasion: ["birthday", "anniversary", "congratulations", "thank-you"],
      recipient: ["for-him", "for-her", "for-kids"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["trending", "essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/assorted-chocolate-box",
    deliveryLabel: "Today",
  },
  {
    id: "personalized-mug",
    name: "Personalized Mug",
    subtitle: "Custom Text",
    items: ["Custom Name", "Ceramic", "Gift Box"],
    price: 399,
    originalPrice: 499,
    rating: 4.7,
    reviews: 820,
    brand: "Giftify",
    categoryId: "mugs",
    additionalCategoryIds: ["personalized-gifts"],
    subcategoryId: "personalized-mugs",
    attributes: {
      occasion: ["birthday", "thank-you"],
      recipient: ["for-him", "for-her", "for-kids"],
      productType: ["personalized"],
      delivery: ["same-day"],
    },
    collections: ["trending", "essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/personalized-mug",
    deliveryLabel: "Today",
  },
  {
    id: "mens-bracelet",
    name: "Men's Bracelet",
    subtitle: "Adjustable",
    items: ["Steel", "Adjustable", "Gift Box"],
    price: 799,
    originalPrice: 999,
    rating: 4.6,
    reviews: 530,
    brand: "Urban Edge",
    categoryId: "jewellery",
    subcategoryId: "bracelets",
    attributes: {
      occasion: ["birthday", "anniversary"],
      recipient: ["for-him"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/mens-bracelet",
    deliveryLabel: "Today",
  },
  {
    id: "heart-pendant",
    name: "Heart Pendant",
    subtitle: "Chain and pendant",
    items: ["Chain", "Pendant", "Gift Box"],
    price: 1299,
    originalPrice: 1599,
    rating: 4.8,
    reviews: 460,
    brand: "Bella",
    categoryId: "jewellery",
    subcategoryId: "pendants",
    attributes: {
      occasion: ["birthday", "anniversary"],
      recipient: ["for-her"],
      productType: ["single-gift"],
      delivery: ["scheduled"],
    },
    collections: ["essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/heart-pendant",
    deliveryLabel: "Tomorrow",
  },
  {
    id: "eau-de-parfum",
    name: "Eau de Parfum (50 ml)",
    subtitle: "50 ml",
    items: ["50 ml", "Long Lasting", "Gift Box"],
    price: 999,
    originalPrice: 1299,
    rating: 4.6,
    reviews: 620,
    brand: "Bella",
    categoryId: "perfumes",
    subcategoryId: "fragrances",
    attributes: {
      occasion: ["birthday", "anniversary", "thank-you"],
      recipient: ["for-him", "for-her"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/eau-de-parfum",
    deliveryLabel: "Today",
  },
  {
    id: "premium-chocolates",
    name: "Premium Chocolates",
    subtitle: "Handcrafted assortment",
    items: ["Assorted", "Handcrafted", "Gift Box"],
    price: 699,
    originalPrice: 849,
    rating: 4.9,
    reviews: 1100,
    brand: "Sweet Tooth",
    categoryId: "chocolates",
    subcategoryId: "chocolate-boxes",
    attributes: {
      occasion: ["birthday", "anniversary", "thank-you"],
      recipient: ["for-him", "for-her"],
      productType: ["single-gift"],
      delivery: ["same-day"],
    },
    collections: ["trending", "essentials"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/products/premium-chocolates",
    deliveryLabel: "Today",
  },
  {
    id: "birthday-bliss",
    name: "Birthday Bliss Hamper",
    subtitle: "Roses, chocolates, teddy and card",
    items: ["Roses", "Chocolates", "Teddy", "Card"],
    price: 1499,
    originalPrice: 1799,
    rating: 4.9,
    reviews: 3200,
    brand: "Surpriselly",
    categoryId: "gourmet-hampers",
    subcategoryId: "chocolate-hampers",
    attributes: {
      occasion: ["birthday"],
      recipient: ["for-her", "for-kids"],
      productType: ["hamper"],
      delivery: ["same-day"],
    },
    collections: ["bestseller", "trending"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/hampers/birthday-bliss",
    deliveryLabel: "Today",
    stock: 3,
  },
  {
    id: "self-care-escape",
    name: "Self Care Escape Hamper",
    subtitle: "Body care, candle, towel and relax kit",
    items: ["Body Care", "Candle", "Towel", "Relax Kit"],
    price: 1599,
    originalPrice: 1899,
    rating: 4.8,
    reviews: 2400,
    brand: "Surpriselly",
    categoryId: "self-care-hampers",
    subcategoryId: "self-care-hamper",
    attributes: {
      occasion: ["birthday", "anniversary", "self-care"],
      recipient: ["for-him", "for-her"],
      productType: ["hamper"],
      delivery: ["scheduled"],
    },
    collections: ["bestseller", "trending"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/hampers/self-care-escape",
    deliveryLabel: "Tomorrow",
    stock: 7,
  },
  {
    id: "anniversary-love",
    name: "Anniversary Love Hamper",
    subtitle: "Roses, chocolates and scented candle",
    items: ["Roses", "Chocolates", "Scented Candle"],
    price: 1799,
    originalPrice: 1999,
    rating: 4.8,
    reviews: 1900,
    brand: "Surpriselly",
    categoryId: "gift-hampers",
    subcategoryId: "gourmet-hamper",
    attributes: {
      occasion: ["anniversary"],
      recipient: ["for-him", "for-her"],
      productType: ["hamper"],
      delivery: ["scheduled"],
    },
    collections: ["bestseller"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/hampers/anniversary-love",
    deliveryLabel: "Tomorrow",
    stock: 2,
  },
  {
    id: "corporate-welcome",
    name: "Corporate Welcome Hamper",
    subtitle: "Bottle, notebook, pen and premium kit",
    items: ["Bottle", "Notebook", "Pen", "Premium Kit"],
    price: 1699,
    originalPrice: 1999,
    rating: 4.7,
    reviews: 1200,
    brand: "Surpriselly",
    categoryId: "corporate-gifts",
    subcategoryId: "corporate-welcome-kits",
    attributes: {
      occasion: ["corporate", "congratulations"],
      recipient: ["for-him", "for-her"],
      productType: ["hamper"],
      delivery: ["scheduled"],
    },
    collections: ["bestseller"],
    image: DEFAULT_PRODUCT_IMAGE,
    href: "/hampers/corporate-welcome",
    deliveryLabel: "Tomorrow",
  },
];

export type ProductFilters = {
  categoryId?: CategoryId;
  subcategoryId?: SubcategoryId;
  attributes?: Partial<Record<ProductAttributeId, string>>;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  minRating?: number;
};

export function filterProducts(filters: ProductFilters = {}) {
  return PRODUCTS.filter((product) => {
    if (
      filters.categoryId &&
      product.categoryId !== filters.categoryId &&
      !product.additionalCategoryIds?.includes(filters.categoryId)
    ) {
      return false;
    }

    if (
      filters.subcategoryId &&
      product.subcategoryId !== filters.subcategoryId
    ) {
      return false;
    }

    if (filters.minPrice !== undefined && product.price < filters.minPrice) {
      return false;
    }

    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) {
      return false;
    }

    if (filters.brand && product.brand !== filters.brand) {
      return false;
    }

    if (filters.minRating !== undefined && product.rating < filters.minRating) {
      return false;
    }

    return Object.entries(filters.attributes ?? {}).every(([id, value]) => {
      if (!value) {
        return true;
      }

      const attributeId = id as ProductAttributeId;
      return product.attributes[attributeId]?.includes(
        value as ProductAttributeValueId,
      );
    });
  });
}

export function getProductsByCollection(collectionId: ProductCollectionId) {
  return PRODUCTS.filter((product) =>
    product.collections.includes(collectionId),
  );
}
