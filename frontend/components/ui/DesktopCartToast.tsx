"use client";

import { useEffect, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import {
  useCatalog,
  type LastAddedItem,
} from "@/features/products/components/CatalogProvider";

function ToastBubble({
  item,
  onDone,
  onOpenCart,
}: {
  item: LastAddedItem;
  onDone: () => void;
  onOpenCart: () => void;
}) {
  const [phase, setPhase] = useState<
    "circle" | "expanding" | "visible" | "leaving"
  >("circle");

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase("expanding"), 180);
    const t2 = window.setTimeout(() => setPhase("visible"), 420);
    const t3 = window.setTimeout(() => setPhase("leaving"), 3000);
    const t4 = window.setTimeout(() => onDone(), 3400);

    const dismissOnClick = () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      setPhase("leaving");
      window.setTimeout(() => onDone(), 320);
    };

    const attachId = window.setTimeout(() => {
      window.addEventListener("pointerdown", dismissOnClick, { once: true });
    }, 60);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(attachId);
      window.removeEventListener("pointerdown", dismissOnClick);
    };
  }, [onDone]);

  const isCircle = phase === "circle";
  const isLeaving = phase === "leaving";
  const showText = phase === "expanding" || phase === "visible";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-50 hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
        isLeaving
          ? "pointer-events-none translate-y-24 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenCart();
          setPhase("leaving");
          window.setTimeout(() => onDone(), 320);
        }}
        className="flex items-center overflow-hidden rounded-full border border-emerald-300/60 bg-emerald-600 text-white shadow-[0_20px_45px_-12px_rgba(6,95,70,0.5)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-emerald-700"
        style={{
          height: "52px",
          width: isCircle ? "52px" : "auto",
          maxWidth: isCircle ? "52px" : "380px",
          padding: isCircle ? "0 14px" : "0 18px 0 10px",
        }}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20">
          {isCircle ? <ShoppingBag size={18} /> : <Check size={18} />}
        </span>

        <span
          className={`ml-3 truncate whitespace-nowrap text-sm font-medium transition-opacity duration-200 ${
            showText ? "opacity-100" : "opacity-0"
          }`}
        >
          {item.name} added to cart
        </span>
      </button>
    </div>
  );
}

export default function DesktopCartToast() {
  const { lastAddedItem, clearLastAddedItem, openCart } = useCatalog();

  if (!lastAddedItem) return null;

  return (
    <ToastBubble
      key={lastAddedItem.ts}
      item={lastAddedItem}
      onDone={clearLastAddedItem}
      onOpenCart={openCart}
    />
  );
}
