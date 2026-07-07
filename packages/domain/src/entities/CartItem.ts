import type { Product } from "./Product";

/** Represents a product line in the shopping cart */
export interface CartItem {
  product: Product;
  quantity: number;
}

/** Calculate the subtotal for this cart line */
export function getSubtotal(item: CartItem): number {
  return item.product.price * item.quantity;
}
