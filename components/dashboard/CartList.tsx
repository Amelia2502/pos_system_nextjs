import type { CartItem as CartItemType } from "../../types/pos";
import CartItem from "./CartItem";

export default function CartList({
  cart,
  onUpdate,
}: {
  cart: CartItemType[];
  onUpdate: (id: number, delta: number) => void;
}) {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto thin-scroll divide-y divide-border">
      {cart.length ? (
        cart.map((item) => (
          <CartItem key={item.product.id} item={item} onUpdate={onUpdate} />
        ))
      ) : (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="w-10 h-10 rounded-lg border border-border bg-canvas flex items-center justify-center text-muted mb-2.5">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
            >
              <path d="M6 7h12l-1 12H7L6 7z" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
          </div>
          <p className="text-sm font-medium text-ink">Keranjang masih kosong</p>
          <p className="text-xs text-muted mt-1 max-w-[230px]">
            Pilih produk di panel kiri atau pindai barcode untuk memulai
            transaksi.
          </p>
        </div>
      )}
    </div>
  );
}
