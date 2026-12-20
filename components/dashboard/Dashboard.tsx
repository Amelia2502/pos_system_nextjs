"use client";

import { useState } from "react";
import { getTotals, getTransactionCode } from "../../lib/pos";
import type { CartItem, PaymentMethod, Products, Receipt } from "../../types/pos";
import Header from "./Header";
import Navbar from "./Navbar";
import ProductGrid from "./ProductGrid";
import SideNav from "./SideNav";
import ReceiptModal from "./ReceiptModal";

type DashboardProps = {
  products: Products[];
  categories: string[];
};

export default function Dashboard({
  products: initialProducts,
  categories,
}: DashboardProps) {
  const [products, setProducts] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("TUNAI");
  const [cashReceived, setCashReceived] = useState(0);
  const [trxCounter, setTrxCounter] = useState(84);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const query = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "Semua" || product.category === selectedCategory) &&
      (product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query)),
  );
  const totals = getTotals(cart);
  const transactionCode = getTransactionCode(trxCounter);

  function addToCart(id: number) {
    const product = products.find((p) => p.id === id);
    if (!product || product.stock === 0 || receipt) return;

    setCart((previous) => {
      const existing = previous.find((item) => item.product.id === id);
      if (!existing) return [...previous, { product, qty: 1 }];
      if (existing.qty >= product.stock) return previous;
      return previous.map((item) =>
        item.product.id === id ? { ...item, qty: item.qty + 1 } : item,
      );
    });
  }

  function updateQty(id: number, delta: number) {
    setCart((previous) =>
      previous
        .map((item) =>
          item.product.id === id
            ? {
                ...item,
                qty: Math.min(item.product.stock, item.qty + delta),
              }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function resetCart() {
    setCart([]);
    setCashReceived(0);
  }

  function checkout() {
    if (
      receipt ||
      totals.total === 0 ||
      (paymentMethod === "TUNAI" && cashReceived < totals.total)
    ) {
      return;
    }

    const paidAmount = paymentMethod === "TUNAI" ? cashReceived : totals.total;

    setReceipt({
      ...totals,
      code: transactionCode,
      items: cart,
      paymentMethod,
      paidAmount,
      changeAmount: paidAmount - totals.total,
    });

    setProducts((previous) =>
      previous.map((product) => ({
        ...product,
        stock: Math.max(
          0,
          product.stock -
            (cart.find((item) => item.product.id === product.id)?.qty ?? 0),
        ),
      })),
    );

    resetCart();
    setTrxCounter((previous) => previous + 1);
  }

  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <section className="flex-1 flex flex-col min-w-0 overflow-hidden border-b lg:border-b-0 lg:border-r border-border">
          <Navbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
          />
          <ProductGrid
            products={filteredProducts}
            cart={cart}
            onAdd={addToCart}
          />
        </section>
        <SideNav
          cart={cart}
          transactionCode={transactionCode}
          onReset={resetCart}
          onUpdate={updateQty}
          totals={totals}
          paymentMethod={paymentMethod}
          cashReceived={cashReceived}
          onPaymentChange={setPaymentMethod}
          onCashChange={setCashReceived}
          onCheckout={checkout}
        />
      </main>
      {receipt && (
        <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
      )}
    </>
  );
}