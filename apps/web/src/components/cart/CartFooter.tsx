"use client";

import { useState } from "react";
import { useCartStore } from "@shopping/store";
import { Dialog } from "@/components/ui/Dialog";

interface CartFooterProps {
  totalPrice: string;
  onClose: () => void;
}

export function CartFooter({ totalPrice, onClose }: CartFooterProps) {
  const clearCart = useCartStore((s) => s.clearCart);
  const [showCheckoutDialog, setShowCheckoutDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckoutConfirm = () => {
    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      setShowCheckoutDialog(false);
      onClose();
      alert("結帳成功！感謝您的購買。");
    }, 1500);
  };

  return (
    <>
      <div className="border-t-2 border-gray-200 px-5 py-4 bg-white">
        {/* Total */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-600 font-medium">總計</span>
          <span className="text-2xl font-bold text-gray-900">{totalPrice}</span>
        </div>

        {/* Checkout button */}
        <button
          onClick={() => setShowCheckoutDialog(true)}
          className="w-full py-3 rounded-lg bg-[var(--color-primary)] 
                     hover:bg-[var(--color-primary-hover)] text-white 
                     font-bold text-base transition-colors active:scale-[0.98]"
        >
          結帳
        </button>
      </div>

      {/* Checkout confirmation dialog — Requirement #1 */}
      <Dialog
        isOpen={showCheckoutDialog}
        onClose={() => !isProcessing && setShowCheckoutDialog(false)}
        onConfirm={handleCheckoutConfirm}
        title="確認結帳"
        message={`您的訂單總計為 ${totalPrice}，確定要結帳嗎？`}
        confirmLabel="確認結帳"
        cancelLabel="取消"
        variant="default"
        isLoading={isProcessing}
      />
    </>
  );
}
