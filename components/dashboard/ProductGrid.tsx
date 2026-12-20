import type { CartItem, Products } from "../../types/pos";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, cart, onAdd }: { products: Products[]; cart: CartItem[]; onAdd: (id: number) => void }) {
  return (
    <div className="flex-1 overflow-y-auto thin-scroll p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-muted">Menampilkan <span className="font-semibold text-ink">{products.length}</span> produk</p>
        <p className="text-[11px] text-muted hidden sm:block">Klik kartu produk untuk menambahkan ke keranjang</p>
      </div>
      {products.length ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
          {products.map((product) => <ProductCard key={product.id} product={product} qtyInCart={cart.find((item) => item.product.id === product.id)?.qty ?? 0} onAdd={onAdd} />)}
        </div>
      ) : (
        <div className="py-16 text-center">
          <p className="text-sm font-medium text-ink">Produk tidak ditemukan</p>
          <p className="text-xs text-muted mt-1">Coba kata kunci lain atau periksa kembali kode SKU.</p>
        </div>
      )}
    </div>
  );
}
