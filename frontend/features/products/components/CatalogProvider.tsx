"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CATEGORIES } from "@/features/products/services/categories";
import { OCCASIONS } from "@/features/products/services/occasions";
import { PRODUCT_ATTRIBUTES, PRODUCT_COLLECTIONS } from "@/features/products/services/attributes";
import {
  filterProducts,
  getProductsByCollection,
  PRODUCTS,
} from "@/features/products/services/products";
import { SUBCATEGORIES } from "@/features/products/services/subcategories";

const catalog = {
  categories: CATEGORIES,
  subcategories: SUBCATEGORIES,
  occasions: OCCASIONS,
  attributes: PRODUCT_ATTRIBUTES,
  collections: PRODUCT_COLLECTIONS,
  products: PRODUCTS,
  filterProducts,
  getProductsByCollection,
};

export type LastAddedItem = {
  id: string;
  name: string;
  image: string;
  ts: number;
};

type CatalogContextValue = typeof catalog & {
  cartItems: Record<string, number>;
  cartCount: number;
  addToCart: (productId: string) => void;
  setCartQuantity: (productId: string, quantity: number) => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  wishlistIds: string[];
  wishlistCount: number;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  lastAddedItem: LastAddedItem | null;
  clearLastAddedItem: () => void;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Record<string, number>>({});
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<LastAddedItem | null>(
    null,
  );
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const clearLastAddedItem = useCallback(() => setLastAddedItem(null), []);
  const addToCart = useCallback((productId: string) => {
    const product = PRODUCTS.find((item) => item.id === productId);
    if (!product) {
      throw new Error(`Unknown product: ${productId}`);
    }

    setCartItems((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }));
    setLastAddedItem({
      id: product.id,
      name: product.name,
      image: product.image,
      ts: Date.now(),
    });
  }, []);
  const toggleWishlist = useCallback((productId: string) => {
    if (!PRODUCTS.some((product) => product.id === productId)) {
      throw new Error(`Unknown product: ${productId}`);
    }
    setWishlistIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }, []);
  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds],
  );
  const setCartQuantity = useCallback((productId: string, quantity: number) => {
    if (!PRODUCTS.some((product) => product.id === productId)) {
      throw new Error(`Unknown product: ${productId}`);
    }

    setCartItems((current) => {
      const next = { ...current };
      if (quantity <= 0) {
        delete next[productId];
      } else {
        next[productId] = quantity;
      }
      return next;
    });
  }, []);
  const cartCount = Object.values(cartItems).reduce(
    (total, quantity) => total + quantity,
    0,
  );
  const wishlistCount = wishlistIds.length;
  const value = useMemo(
    () => ({
      ...catalog,
      cartItems,
      cartCount,
      addToCart,
      setCartQuantity,
      isCartOpen,
      openCart,
      closeCart,
      wishlistIds,
      wishlistCount,
      isWishlisted,
      toggleWishlist,
      lastAddedItem,
      clearLastAddedItem,
    }),
    [
      addToCart,
      cartCount,
      cartItems,
      clearLastAddedItem,
      closeCart,
      isCartOpen,
      isWishlisted,
      lastAddedItem,
      openCart,
      setCartQuantity,
      toggleWishlist,
      wishlistCount,
      wishlistIds,
    ],
  );

  return (
    <CatalogContext.Provider value={value}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error("useCatalog must be used within a CatalogProvider");
  }

  return context;
}
