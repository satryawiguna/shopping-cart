"use client";

import { useState } from "react";
import type { CartItem as CartItemType } from "@shopping/domain";
import { formatMoney } from "@shopping/domain";
import { useCartStore } from "@shopping/store";
import { Dialog } from "@/components/ui/Dialog";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const [showRemoveDialog, setShowRemoveDialog] = useState(false);

  const handleDecrement = () => {
    updateQuantity(item.product.id, item.quantity - 1);
  };

  const handleIncrement = () => {
    updateQuantity(item.product.id, item.quantity + 1);
  };

  const handleRemoveConfirm = () => {
    removeFromCart(item.product.id);
    setShowRemoveDialog(false);
  };

  return (
    <>
      <div className="flex items-center gap-3 py-4">
        {/* Image placeholder */}
        <div
          className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center 
                       text-gray-400 shrink-0"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 text-sm truncate">
            {item.product.name}
          </h4>
          <p className="text-[var(--color-primary)] font-bold text-sm">
            {formatMoney(item.product.price)}
          </p>

          {/* Quantity controls */}
          <div className="flex items-center gap-2 mt-1.5">
            <button
              onClick={handleDecrement}
              className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 
                         flex items-center justify-center text-gray-600 
                         font-medium transition-colors text-sm"
              aria-label="減少數量"
            >
              −
            </button>
            <span className="w-8 text-center font-bold text-gray-900 text-sm">
              {item.quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 
                         flex items-center justify-center text-gray-600 
                         font-medium transition-colors text-sm"
              aria-label="增加數量"
            >
              +
            </button>
          </div>
        </div>

        {/* Subtotal & Remove */}
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="font-bold text-gray-900 text-sm">
            {formatMoney(item.product.price * item.quantity)}
          </span>
          <button
            onClick={() => setShowRemoveDialog(true)}
            className="text-gray-400 hover:text-[var(--color-primary)] 
                       transition-colors text-lg leading-none p-1"
            aria-label={`移除 ${item.product.name}`}
          >
            ×
          </button>
        </div>
      </div>

      {/* Remove confirmation dialog — Requirement #1 */}
      <Dialog
        isOpen={showRemoveDialog}
        onClose={() => setShowRemoveDialog(false)}
        onConfirm={handleRemoveConfirm}
        title="移除商品"
        message={`確定要移除「${item.product.name}」嗎？`}
        confirmLabel="移除"
        cancelLabel="取消"
        variant="danger"
      />
    </>
  );
}
