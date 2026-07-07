"use client";

import { useState, useCallback } from "react";
import type { Product } from "@shopping/domain";
import { formatMoney } from "@shopping/domain";
import { useCartStore } from "@shopping/store";
import { useToastStore } from "@/hooks/useToast";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((s) => s.addToCart);
  const showToast = useToastStore((s) => s.showToast);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = useCallback(() => {
    addToCart(product, 1);
    showToast(`已將「${product.name}」加入購物車`);

    // Brief visual feedback
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1000);
  }, [product, addToCart, showToast]);

  return (
    <div
      className="bg-[var(--color-card)] border border-gray-200 rounded-xl p-4 
                 shadow-sm hover:shadow-md transition-shadow group"
    >
      {/* Image placeholder */}
      <div
        className="w-full aspect-[4/3] bg-gray-100 rounded-lg mb-3 flex items-center 
                   justify-center text-gray-400 text-sm group-hover:bg-gray-200 transition-colors"
      >
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>

      {/* Product name */}
      <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base truncate">
        {product.name}
      </h3>

      {/* Price */}
      <p className="text-lg sm:text-xl font-bold text-[var(--color-primary)] mb-3">
        {formatMoney(product.price)}
      </p>

      {/* Add to cart button */}
      <button
        onClick={handleAdd}
        disabled={justAdded}
        className={`w-full py-2.5 rounded-lg font-medium text-sm transition-all
          ${justAdded
            ? "bg-green-100 text-green-700 cursor-default"
            : "bg-[var(--color-success)] hover:bg-[var(--color-success-hover)] text-white active:scale-[0.98]"
          }`}
      >
        {justAdded ? "✓ 已加入" : "加入購物車"}
      </button>
    </div>
  );
}
