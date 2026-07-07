"use client";

import { useCartStore } from "@shopping/store";
import { Cart } from "@shopping/domain";

interface HeaderProps {
  onCartToggle: () => void;
  isCartOpen: boolean;
}

export function Header({ onCartToggle, isCartOpen }: HeaderProps) {
  const items = useCartStore((s) => s.items);
  const cart = new Cart(items);
  const totalItems = cart.getTotalItems();

  return (
    <header className="sticky top-0 z-50 bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            精品商店
          </h1>

          {/* Cart button */}
          <button
            onClick={onCartToggle}
            className="relative flex items-center gap-2 bg-[var(--color-primary)] 
                       hover:bg-[var(--color-primary-hover)] px-4 py-2 rounded-lg 
                       transition-colors font-medium text-sm sm:text-base"
            aria-label="購物車"
            aria-expanded={isCartOpen}
          >
            <span className="text-lg">🛒</span>
            <span className="hidden sm:inline">購物車</span>

            {/* Badge — Requirement #3 */}
            {totalItems > 0 && (
              <span
                className="absolute -top-2 -right-2 bg-white text-[var(--color-primary)] 
                           rounded-full w-6 h-6 flex items-center justify-center 
                           text-xs font-bold shadow-md"
                aria-label={`${totalItems} 件商品`}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
