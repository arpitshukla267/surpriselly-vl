"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCatalog } from "@/features/products/components/CatalogProvider";

export default function ProductPurchaseActions({
  productId,
}: {
  productId: string;
}) {
  const router = useRouter();
  const { addToCart } = useCatalog();
  const [added, setAdded] = useState(false);

  const addItem = () => {
    addToCart(productId);
    setAdded(true);
  };

  const buyNow = () => {
    addItem();
    router.push("/cart");
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        onClick={addItem}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-800 px-5 py-3.5 text-sm font-semibold text-purple-900 transition-colors hover:bg-purple-50"
      >
        <ShoppingBag size={17} />
        {added ? "Added to cart" : "Add to cart"}
      </button>
      <button
        type="button"
        onClick={buyNow}
        className="rounded-full bg-purple-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-purple-950"
      >
        Buy now
      </button>
    </div>
  );
}
