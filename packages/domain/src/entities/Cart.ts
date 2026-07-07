import type { Product } from "./Product";
import type { CartItem } from "./CartItem";
import { getSubtotal } from "./CartItem";

/**
 * Cart aggregate root — manages all cart operations.
 * Pure business logic with zero framework dependencies.
 */
export class Cart {
  items: CartItem[];

  constructor(items: CartItem[] = []) {
    this.items = items;
  }

  /**
   * Add a product to the cart.
   * If the product already exists, quantity is ADDED (not replaced).
   * Requirement #5: supports arbitrary quantities, not just +1.
   */
  addItem(product: Product, quantity: number = 1): void {
    const existing = this.items.find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
  }

  /** Remove an item entirely from the cart */
  removeItem(productId: number): void {
    this.items = this.items.filter((item) => item.product.id !== productId);
  }

  /**
   * Set absolute quantity for a cart item.
   * If newQuantity <= 0, the item is removed.
   * Requirement #5: absolute quantity, not a delta.
   */
  updateQuantity(productId: number, newQuantity: number): void {
    if (newQuantity <= 0) {
      this.removeItem(productId);
      return;
    }
    const item = this.items.find((item) => item.product.id === productId);
    if (item) {
      item.quantity = newQuantity;
    }
  }

  /** Remove all items */
  clear(): void {
    this.items = [];
  }

  /** Sum of all item quantities — Requirement #3 */
  getTotalItems(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /** Sum of all item subtotals */
  getTotalPrice(): number {
    return this.items.reduce((sum, item) => sum + getSubtotal(item), 0);
  }
}
