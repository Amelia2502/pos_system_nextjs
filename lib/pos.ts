import type { CartItem, Totals } from "../types/pos";

export const formatRp = (amount: number) =>
  "Rp " + Math.round(amount).toLocaleString("id-ID");

export function getTotals(cart: CartItem[]): Totals {
  const subtotal = cart.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const tax = Math.round(subtotal * 0.11);
  return { subtotal, tax, total: subtotal + tax };
}

export function getTransactionCode(counter: number) {
  return "#TRX-20261213-" + String(counter).padStart(3, "0");
}
