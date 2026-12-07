"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Gift,
  ArrowRight,
  Tag,
  ShieldCheck,
  Check,
  AlertCircle,
} from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

export function CartDrawer() {
  const router = useRouter();
  const {
    cartItems: catalogCartMap,
    products,
    addToCart,
    setCartQuantity,
    isCartOpen,
    closeCart,
  } = useCatalog();

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
  } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const cartItems = useMemo(() => {
    return Object.entries(catalogCartMap)
      .filter(([, qty]) => qty > 0)
      .flatMap(([productId, quantity]) => {
        const product = products.find((p) => p.id === productId);
        return product ? [{ product, quantity }] : [];
      });
  }, [catalogCartMap, products]);

  useEffect(() => {
    if (!isCartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isCartOpen, closeCart]);

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0,
      ),
    [cartItems],
  );

  const originalSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (acc, item) =>
          acc +
          Math.max(item.product.originalPrice, item.product.price) *
            item.quantity,
        0,
      ),
    [cartItems],
  );

  const couponDiscount = appliedCoupon?.discount ?? 0;
  const finalTotal = Math.max(0, subtotal - couponDiscount);
  const totalSavings = Math.max(0, originalSubtotal - subtotal + couponDiscount);

  // Free Gift Threshold (₹999)
  const freeGiftGoal = 999;
  const remainingForGift = Math.max(0, freeGiftGoal - subtotal);
  const giftProgress = Math.min(100, (subtotal / freeGiftGoal) * 100);

  const cartProductIds = useMemo(
    () => new Set(cartItems.map((item) => item.product.id)),
    [cartItems],
  );

  const crossSellProducts = useMemo(
    () =>
      products
        .filter((product) => !cartProductIds.has(product.id))
        .slice(0, 3),
    [products, cartProductIds],
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    if (code === "SURPRISE10") {
      setAppliedCoupon({ code, discount: Math.round(subtotal * 0.1) });
      setCouponError(null);
      setCouponCode("");
    } else {
      setCouponError("Invalid coupon code. Try SURPRISE10 for 10% off.");
    }
  };

  const handleCheckoutClick = () => {
    closeCart();
    router.push("/checkout");
  };

  const totalCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div
      className={`hidden md:flex fixed inset-0 z-[100] justify-end text-left transition-opacity duration-300 ${
        isCartOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeCart}
      />

      {/* Slide-over Drawer Panel from Right Side */}
      <div
        className={`relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between z-10 overflow-hidden text-left transform transition-transform duration-300 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-300/30 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-purple-200" />
            <h2 className="text-lg font-semibold tracking-tight">
              YOUR CART ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Incentive Banner */}
        <div className="bg-[#3B0764] text-white px-4 py-2.5 text-xs flex items-center justify-between border-b border-purple-300/20 shrink-0">
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-purple-200 shrink-0" />
            <span className="font-semibold text-purple-100">
              Yay! You&apos;ve unlocked curated gift perks!
            </span>
          </div>
          <span className="bg-purple-200 text-purple-950 px-2 py-0.5 rounded text-[10px] font-semibold">
            SAME DAY
          </span>
        </div>

        {/* Gift Milestone Progress Bar */}
        <div className="bg-[#F7F5EF] p-4 border-b border-neutral-200 shrink-0">
          <div className="flex items-center justify-between text-xs mb-1.5 font-semibold text-neutral-800">
            {remainingForGift > 0 ? (
              <span>
                Add gifts worth{" "}
                <span className="text-purple-900">₹{remainingForGift}</span> for
                a Mystery Gift 🎁
              </span>
            ) : (
              <span className="text-purple-900 flex items-center gap-1">
                <Check className="w-4 h-4 text-purple-900" /> Mystery Gift
                Unlocked! 🎁
              </span>
            )}
            <span className="text-neutral-600 font-semibold">Goal: ₹999</span>
          </div>
          <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-400 to-purple-900 transition-all duration-300 rounded-full"
              style={{ width: `${giftProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 divide-y divide-neutral-100">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-800">
                Your cart is empty
              </h3>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                Discover thoughtful hampers, cakes, flowers, and curated gifts
                for every celebration.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="bg-purple-900 text-white text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-purple-800 transition-colors cursor-pointer"
              >
                Browse Gifts
              </button>
            </div>
          ) : (
            cartItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="pt-3 first:pt-0 flex gap-3 items-center"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-neutral-900 truncate">
                    {product.name}
                  </h4>
                  <div className="text-xs text-neutral-500">
                    {product.subtitle}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-semibold text-sm text-purple-900">
                      ₹{product.price}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-neutral-400 font-semibold line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setCartQuantity(product.id, quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-1 hover:bg-neutral-100 text-neutral-600 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 text-xs font-semibold text-neutral-800">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCartQuantity(product.id, quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-1 hover:bg-neutral-100 text-neutral-600 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCartQuantity(product.id, 0)}
                    className="text-red-500 hover:text-red-700 p-1 text-xs font-semibold cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}

          {/* Cross-sell section */}
          {cartItems.length > 0 && crossSellProducts.length > 0 && (
            <div className="pt-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-purple-900 mb-3 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-purple-600" />
                <span>Recommended Gift Add-ons</span>
              </div>
              <div className="space-y-2">
                {crossSellProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-[#F7F5EF] p-2.5 rounded-xl border border-neutral-200 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="truncate">
                        <div className="text-xs font-medium text-neutral-900 truncate">
                          {prod.name}
                        </div>
                        <div className="text-[11px] text-purple-900 font-medium">
                          ₹{prod.price}{" "}
                          {prod.originalPrice > prod.price && (
                            <span className="text-neutral-400 font-normal line-through text-[10px]">
                              ₹{prod.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(prod.id)}
                      className="bg-purple-900 hover:bg-purple-800 text-white text-[11px] font-medium px-3 py-1.5 rounded-lg shrink-0 cursor-pointer"
                    >
                      + ADD
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-neutral-200 bg-white space-y-3 shrink-0">
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter coupon (e.g. SURPRISE10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                disabled={Boolean(appliedCoupon)}
                className="flex-1 px-3 py-2 text-xs border border-neutral-300 rounded-lg focus:outline-none focus:border-purple-900 uppercase disabled:bg-neutral-100 disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={!couponCode.trim() || Boolean(appliedCoupon)}
                className="bg-purple-900 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-purple-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Apply
              </button>
            </form>

            {couponError && (
              <div className="text-xs text-red-700 bg-red-50 p-2 rounded-lg font-medium flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{couponError}</span>
              </div>
            )}

            {appliedCoupon && (
              <div className="text-xs text-emerald-700 bg-emerald-50 p-2 rounded-lg font-medium flex items-center justify-between">
                <span>
                  Coupon {appliedCoupon.code} applied (-₹
                  {appliedCoupon.discount})
                </span>
                <button
                  type="button"
                  onClick={() => setAppliedCoupon(null)}
                  className="text-neutral-500 font-semibold cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}

            {totalSavings > 0 && (
              <div className="text-xs text-center font-bold text-purple-900 bg-purple-900/10 py-1.5 rounded-lg">
                🎉 Total Savings on this order: ₹{totalSavings}
              </div>
            )}

            <div className="space-y-1 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-neutral-800">
                  ₹{subtotal}
                </span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="text-emerald-700 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-neutral-200 text-sm font-semibold text-neutral-900">
                <span>Estimated Total</span>
                <span className="text-purple-900 text-base">₹{finalTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckoutClick}
              className="w-full bg-purple-900 hover:bg-purple-800 text-white font-semibold text-sm py-3.5 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4 text-purple-200 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-900" />
              <span>UPI • Cards • NetBanking • Cash on Delivery</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;
