export type Products = {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  thumbnail: string;
};

export type CategoryProducts = {
  slug: string;
  name: string;
  url: string;
};

export type CartItem = { product: Products; qty: number };
export type PaymentMethod = "TUNAI" | "QRIS" | "DEBIT";
export type Totals = { subtotal: number; tax: number; total: number };

export type Receipt = Totals & {
  code: string;
  items: CartItem[];
  paymentMethod: PaymentMethod;
  paidAmount: number;
  changeAmount: number;
};
