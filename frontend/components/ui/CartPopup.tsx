"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useRef,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronRight, ShoppingBag, Check } from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

export type CartPopupItem = {
  product?: {
    id?: string;
    name?: string;
    image?: string;
  };
  id?: string;
  name?: string;
  image?: string;
  images?: Array<string | { url?: string }>;
  selectedWeight?: string;
  quantity: number;
};

interface CartPopupProps {
  cartItems?: CartPopupItem[];
  onOpenCart?: () => void;
  isSearchOpen?: boolean;
}

const KNOWN_TOP_LEVEL_PAGES = new Set([
  "",
  "store",
  "wishlist",
  "products",
  "occasions",
  "collections",
  "cart",
  "checkout",
  "account",
  "login",
  "register",
  "forgot-password",
  "reset-password",
  "search",
  "become-a-seller",
]);

function hasListingFilterBottomBar(pathname: string | null): boolean {
  if (!pathname) return false;
  if (
    pathname.startsWith("/products") ||
    pathname.startsWith("/collections") ||
    pathname.startsWith("/occasions") ||
    pathname.startsWith("/store/")
  ) {
    return true;
  }
  const firstSegment = pathname.split("/").filter(Boolean)[0] ?? "";
  return firstSegment !== "" && !KNOWN_TOP_LEVEL_PAGES.has(firstSegment);
}

export function CartPopup({
  cartItems: propsCartItems,
  onOpenCart,
  isSearchOpen = false,
}: CartPopupProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { cartItems: catalogCartMap, products } = useCatalog();

  const cartItems = useMemo<CartPopupItem[]>(() => {
    if (propsCartItems) return propsCartItems;
    return Object.entries(catalogCartMap)
      .filter(([, qty]) => qty > 0)
      .map(([productId, quantity]) => {
        const product = products.find((p) => p.id === productId);
        return {
          id: productId,
          name: product?.name,
          image: product?.image,
          product: product
            ? { id: product.id, name: product.name, image: product.image }
            : undefined,
          quantity,
        };
      });
  }, [catalogCartMap, products, propsCartItems]);

  const totalItems = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  }, [cartItems]);

  const [isVisible, setIsVisible] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [newItemAdded, setNewItemAdded] = useState(false);

  const hasAppearedRef = useRef(false);
  const [entrancePhase, setEntrancePhase] = useState<
    "hidden" | "circle" | "expanding" | "content" | "done"
  >("hidden");

  const prevTotalRef = useRef(-1);
  const newItemTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const recentItems = useMemo(() => {
    const lastThree = cartItems.slice(-3);
    return [...lastThree].reverse();
  }, [cartItems]);

  useEffect(() => {
    if (prevTotalRef.current === -1) {
      prevTotalRef.current = totalItems;
      return;
    }

    if (totalItems > prevTotalRef.current) {
      setNewItemAdded(true);
      if (newItemTimerRef.current) {
        clearTimeout(newItemTimerRef.current);
      }
      newItemTimerRef.current = setTimeout(() => {
        setNewItemAdded(false);
        newItemTimerRef.current = null;
      }, 3000);
    }
    prevTotalRef.current = totalItems;

    return () => {
      if (newItemTimerRef.current) {
        clearTimeout(newItemTimerRef.current);
      }
    };
  }, [totalItems]);

  const getItemImage = (item: CartPopupItem) => {
    if (item?.product?.image) return item.product.image;
    if (item?.image) return item.image;
    if (item?.images && item.images[0]) {
      const firstImage = item.images[0];
      return typeof firstImage === "string" ? firstImage : firstImage?.url;
    }
    return null;
  };

  const getItemName = (item: CartPopupItem) => {
    return item?.product?.name || item?.name || "Gift Item";
  };

  const excludedPaths = [
    "/cart",
    "/checkout",
    "/recipes",
    "/contact",
    "/about",
    "/privacy-policy",
    "/terms-of-service",
    "/story",
    "/orders",
  ];

  const isDynamicExcludedPage =
    pathname?.startsWith("/recipes/") || pathname?.startsWith("/products/");

  const isExcludedPage =
    excludedPaths.includes(pathname || "") ||
    isDynamicExcludedPage ||
    pathname?.endsWith("/cart");

  const cartPopupBottom = hasListingFilterBottomBar(pathname)
    ? "7.75rem"
    : "4.75rem";

  useEffect(() => {
    const checkPanels = () => {
      const isBodyLocked = document.body.style.overflow === "hidden";

      const openOverlays = document.querySelectorAll(
        '.fixed.inset-0.opacity-100:not(.pointer-events-none), [aria-hidden="false"][role="dialog"], [role="dialog"][aria-modal="true"]',
      );

      const hasVisibleOverlay = Array.from(openOverlays).some((el) => {
        const style = window.getComputedStyle(el);
        return (
          style.display !== "none" &&
          style.visibility !== "hidden" &&
          style.opacity !== "0"
        );
      });

      setIsPanelOpen(isBodyLocked || hasVisibleOverlay);
    };

    checkPanels();
    const observer = new MutationObserver(checkPanels);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "aria-hidden"],
    });

    const interval = setInterval(checkPanels, 200);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const show =
      totalItems > 0 && !isExcludedPage && !isPanelOpen && !isSearchOpen;

    setShouldShow(show);

    if (!show) {
      setIsVisible(false);
      setEntrancePhase("hidden");
      hasAppearedRef.current = false;
      return;
    }

    if (!hasAppearedRef.current) {
      hasAppearedRef.current = true;

      setEntrancePhase("circle");
      setIsVisible(false);

      const t1 = setTimeout(() => setEntrancePhase("expanding"), 700);
      const t2 = setTimeout(() => setEntrancePhase("content"), 1050);
      const t3 = setTimeout(() => {
        setEntrancePhase("done");
        setIsVisible(true);
      }, 1400);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }

    setEntrancePhase("done");
    const raf = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [totalItems, isExcludedPage, isPanelOpen, isSearchOpen]);

  const handleCartClick = () => {
    if (onOpenCart) {
      onOpenCart();
    } else {
      router.push("/cart");
    }
  };

  const mobileMeasureRef = useRef<HTMLDivElement>(null);
  const desktopMeasureRef = useRef<HTMLDivElement>(null);
  const [mobileTargetWidth, setMobileTargetWidth] = useState<number | null>(
    null,
  );
  const [desktopTargetWidth, setDesktopTargetWidth] = useState<number | null>(
    null,
  );

  useLayoutEffect(() => {
    const mobileEl = mobileMeasureRef.current;
    const desktopEl = desktopMeasureRef.current;
    if (!mobileEl && !desktopEl) return;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = Math.ceil(entry.contentRect.width) + 36;
        if (entry.target === mobileEl) setMobileTargetWidth(width);
        if (entry.target === desktopEl) setDesktopTargetWidth(width);
      }
    });

    if (mobileEl) ro.observe(mobileEl);
    if (desktopEl) ro.observe(desktopEl);

    return () => ro.disconnect();
  }, [recentItems, totalItems, newItemAdded, shouldShow]);

  if (!shouldShow) return null;

  const isEntrancing = entrancePhase !== "done" && entrancePhase !== "hidden";
  const isCircle = entrancePhase === "circle";
  const showContent = entrancePhase === "content" || entrancePhase === "done";

  const avatarStack = (sizeClass: string, marginClass: string) => (
    <>
      {recentItems.map((item, index) => {
        const itemImage = getItemImage(item);
        const isNewest = index === 0 && newItemAdded;
        return (
          <div
            key={`avatar-${item?.product?.id || item?.id || index}-${index}`}
            className={`relative ${sizeClass} rounded-full overflow-hidden border-2 border-white bg-purple-800 shrink-0 shadow-md transition-all duration-300 ${index > 0 ? marginClass : ""} ${isNewest ? "ring-2 ring-purple-300" : ""}`}
            style={{
              zIndex: recentItems.length - index,
              animation: isNewest
                ? "slideFromRightToFirst 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards"
                : undefined,
            }}
          >
            {itemImage ? (
              <img
                src={itemImage}
                alt={getItemName(item)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-purple-200">
                <ShoppingBag className="w-4 h-4" />
              </div>
            )}
          </div>
        );
      })}
    </>
  );

  const CIRCLE_SIZE = 56;

  return (
    <>
      <style>{`
        @keyframes slideFromRightToFirst {
          0% { transform: translateX(45px) scale(0.4); opacity: 0; }
          65% { transform: translateX(-4px) scale(1.18); opacity: 1; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes cartCircleRise {
          0% { opacity: 0; transform: translateY(100px) scale(0.4); }
          60% { opacity: 1; transform: translateY(-8px) scale(1.05); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* ====== MOBILE Cart Popup ====== */}
      <div
        className={`
          fixed inset-x-0 z-[58] md:hidden
          flex justify-center px-4
          ${entrancePhase === "done" ? "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" : ""}
          ${
            entrancePhase === "done"
              ? isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-12 pointer-events-none"
              : ""
          }
        `}
        style={{ bottom: cartPopupBottom }}
      >
        <button
          onClick={handleCartClick}
          className="cursor-pointer active:scale-[0.98] transition-transform duration-150 relative"
          style={{
            display: "flex",
            alignItems: "center",
            background: "#4C1D95",
            color: "#FFFFFF",
            border: "1px solid rgba(216, 180, 254, 0.55)",
            boxShadow: "0 20px 40px -12px rgba(59, 7, 100, 0.45)",
            overflow: "hidden",
            borderRadius: "9999px",
            ...(isCircle
              ? {
                  width: `${CIRCLE_SIZE}px`,
                  height: `${CIRCLE_SIZE}px`,
                  padding: "0",
                  animation:
                    "cartCircleRise 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                }
              : {
                  width: mobileTargetWidth ? `${mobileTargetWidth}px` : "auto",
                  maxWidth: "calc(100vw - 32px)",
                  minHeight: `${CIRCLE_SIZE}px`,
                  padding: "10px 16px",
                  transition:
                    "width 0.45s cubic-bezier(0.22, 1, 0.36, 1), padding 0.4s ease",
                }),
          }}
        >
          {/* Hidden measurer */}
          <div
            ref={mobileMeasureRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              visibility: "hidden",
              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              whiteSpace: "nowrap",
              top: 0,
              left: 0,
            }}
          >
            {recentItems.length > 0 && (
              <div className="flex items-center shrink-0">
                {avatarStack("w-11 h-11", "-ml-4")}
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-[10px] font-medium uppercase tracking-wider text-purple-200">
                {newItemAdded ? "Added to cart" : "Items in basket"}
              </span>
              <span className="text-sm font-medium text-white">
                {totalItems} {totalItems === 1 ? "Item" : "Items"}
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-white" />
          </div>

          {/* Cart icon */}
          <div
            className="flex items-center justify-center"
            style={{
              position: "absolute",
              left: `${CIRCLE_SIZE / 2}px`,
              top: "50%",
              transform: isCircle
                ? "translate(-50%, -50%) scale(1)"
                : "translate(-50%, -50%) scale(0.4)",
              opacity: isCircle ? 1 : 0,
              transition: "opacity 0.3s ease, transform 0.3s ease",
              pointerEvents: "none",
            }}
          >
            <ShoppingBag className="w-6 h-6 text-purple-200" />
          </div>

          {/* Visible content */}
          <div
            className="flex items-center gap-3 w-full"
            style={{
              opacity: showContent ? 1 : 0,
              transform: showContent ? "translateY(0)" : "translateY(10px)",
              transition:
                "opacity 0.35s ease 0.05s, transform 0.35s ease 0.05s",
            }}
          >
            {recentItems.length > 0 && (
              <div
                className="flex items-center shrink-0"
                style={{ overflow: "visible" }}
              >
                {avatarStack("w-11 h-11", "-ml-5.5")}
              </div>
            )}

            <div className="flex flex-col min-w-0 flex-1">
              <span className="flex items-center justify-center gap-1 text-xs font-semibold uppercase tracking-wider text-purple-200 whitespace-nowrap">
                {newItemAdded ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    Added
                  </>
                ) : (
                  "View Cart"
                )}
              </span>
              <span className="text-sm font-medium text-white whitespace-nowrap">
                {totalItems} {totalItems === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div className="w-9 h-9 rounded-full bg-white text-purple-900 flex items-center justify-center shrink-0 shadow-md">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </button>
      </div>

      {/* ====== DESKTOP Cart Popup (hidden on md+ where CartDrawer is used) ====== */}
      <div
        className={`
          hidden fixed z-40
          ${entrancePhase === "done" ? "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" : ""}
          ${
            entrancePhase === "done"
              ? isVisible
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
              : ""
          }
        `}
        style={{
          right:
            (entrancePhase === "done" && isVisible) || isEntrancing
              ? "24px"
              : "-100%",
          bottom: "24px",
        }}
      >
        <button
          onClick={handleCartClick}
          className="cursor-pointer hover:scale-[1.02] active:scale-[0.99] transition-transform duration-150 relative"
          style={{
            display: "flex",
            alignItems: "center",
            background: "#4C1D95",
            color: "#FFFFFF",
            border: "1px solid rgba(216, 180, 254, 0.55)",
            boxShadow: "0 25px 50px -12px rgba(59, 7, 100, 0.45)",
            textAlign: "left" as const,
            overflow: "hidden",
            borderRadius: "9999px",
            ...(isCircle
              ? {
                  width: `${CIRCLE_SIZE}px`,
                  height: `${CIRCLE_SIZE}px`,
                  padding: "0",
                  animation:
                    "cartCircleRise 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
                }
              : {
                  width: desktopTargetWidth
                    ? `${desktopTargetWidth}px`
                    : "auto",
                  maxWidth: "24rem",
                  minHeight: `${CIRCLE_SIZE}px`,
                  padding: "12px 18px",
                  transition:
                    "width 0.45s cubic-bezier(0.22, 1, 0.36, 1), padding 0.4s ease",
                }),
          }}
        >
          {/* Hidden measurer */}
          <div
            ref={desktopMeasureRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              visibility: "hidden",
              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              whiteSpace: "nowrap",
              top: 0,
              left: 0,
            }}
          >
            {recentItems.length > 0 && (
              <div className="flex items-center shrink-0">
                {avatarStack("w-11 h-11", "-ml-3.5")}
              </div>
            )}
            <div className="flex flex-col pr-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-purple-200">
                {newItemAdded ? "Recently Added" : "Items in Cart"}
              </span>
              <span className="text-sm font-medium text-white">
                {totalItems} {totalItems === 1 ? "Gift Item" : "Gift Items"}
              </span>
              <span className="text-[11px] text-purple-100/80">
                Click to view your cart
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-white" />
          </div>

          {/* Cart icon */}
          <div
            className="flex items-center justify-center"
            style={{
              position: "absolute",
              left: `${CIRCLE_SIZE / 2}px`,
              top: "50%",
              transform: isCircle
                ? "translate(-50%, -50%) scale(1)"
                : "translate(-50%, -50%) scale(0.4)",
              opacity: isCircle ? 1 : 0,
              transition: "opacity 0.3s ease, transform 0.3s ease",
              pointerEvents: "none",
            }}
          >
            <ShoppingBag className="w-6 h-6 text-purple-200" />
          </div>

          {/* Visible content */}
          <div
            className="flex items-center gap-4 w-full"
            style={{
              opacity: showContent ? 1 : 0,
              transform: showContent ? "translateY(0)" : "translateY(10px)",
              transition:
                "opacity 0.35s ease 0.05s, transform 0.35s ease 0.05s",
            }}
          >
            {recentItems.length > 0 && (
              <div
                className="flex items-center shrink-0"
                style={{ overflow: "visible" }}
              >
                {avatarStack("w-11 h-11", "-ml-3.5")}
              </div>
            )}

            <div className="flex flex-col pr-2 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-200 animate-pulse shrink-0" />
                <span className="text-[11px] font-medium text-purple-200 uppercase tracking-wider whitespace-nowrap">
                  {newItemAdded ? "Recently Added" : "Items in Cart"}
                </span>
              </div>
              <span className="text-sm font-medium text-white mt-0.5 whitespace-nowrap">
                {totalItems} {totalItems === 1 ? "Gift Item" : "Gift Items"}
              </span>
              <span className="text-[11px] text-purple-100/80 whitespace-nowrap">
                Click to view your cart
              </span>
            </div>

            <div className="w-9 h-9 rounded-full bg-white text-purple-900 flex items-center justify-center shrink-0 shadow-md ml-auto hover:scale-105 transition-transform">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </button>
      </div>
    </>
  );
}

export default CartPopup;
