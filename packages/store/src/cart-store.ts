import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Cart, type Product, type CartItem, getSubtotal, formatMoney } from "@shopping/domain";

interface CartState {
  /** Internal Cart aggregate instance (serialized as items array) */
  items: CartItem[];

  /** Add product with optional quantity (req #5) */
  addToCart: (product: Product, quantity?: number) => void;

  /** Remove product entirely */
  removeFromCart: (productId: number) => void;

  /** Set absolute quantity (req #5) */
  updateQuantity: (productId: number, newQuantity: number) => void;

  /** Clear all items */
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (product, quantity = 1) => {
        const cart = new Cart(get().items);
        cart.addItem(product, quantity);
        set({ items: cart.items });
      },

      removeFromCart: (productId) => {
        const cart = new Cart(get().items);
        cart.removeItem(productId);
        set({ items: cart.items });
      },

      updateQuantity: (productId, newQuantity) => {
        const cart = new Cart(get().items);
        cart.updateQuantity(productId, newQuantity);
        set({ items: cart.items });
      },

      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: "shopping-cart",
      // Only persist the items array — Cart methods are recreated on hydration
      partialize: (state) => ({ items: state.items }),
    }
  )
);

// ── Derived selectors ────────────────────────────────────────────

/** Total number of items across all cart lines (req #3) */
export function useTotalItems(): number {
  return useCartStore((state) => {
    const cart = new Cart(state.items);
    return cart.getTotalItems();
  });
}

/** Total price of all items */
export function useTotalPrice(): number {
  return useCartStore((state) => {
    const cart = new Cart(state.items);
    return cart.getTotalPrice();
  });
}

/** Formatted total price string */
export function useFormattedTotalPrice(): string {
  const total = useTotalPrice();
  return formatMoney(total);
}
