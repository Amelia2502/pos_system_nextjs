import type { Products } from "../../types/pos";
import { formatRp } from "../../lib/pos";
import ProductImage from "./ProductImage";

type ProductCardProps = {
  product: Products;
  qtyInCart: number;
  onAdd: (id: number) => void;
};

export default function ProductCard({ product, qtyInCart, onAdd }: ProductCardProps) {
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  return (
    <button type="button" disabled={isOutOfStock} onClick={() => onAdd(product.id)} className={`product-card group text-left rounded-xl bg-surface border overflow-hidden flex flex-col justify-between ${isOutOfStock ? "border-border opacity-55 cursor-not-allowed" : qtyInCart > 0 ? "border-accent ring-1 ring-accent bg-zinc-50/40" : "border-border hover:border-zinc-400"}`}>
      <div className="w-full aspect-[4/3] bg-zinc-100 border-b border-border relative overflow-hidden">
        <ProductImage product={product} className={`w-full h-full object-cover object-center transition-transform duration-200 ${isOutOfStock ? "grayscale" : "group-hover:scale-[1.03]"}`} />
        {qtyInCart > 0 && <span className="num-tabular absolute top-2 left-2 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-accent text-white">{qtyInCart}x</span>}
        <div className="absolute top-2 right-2">
          {isOutOfStock ? <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-red-50/95 text-red-600 border border-red-200">Habis</span> : isLowStock ? <span className="num-tabular text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-50/95 text-amber-700 border border-amber-200">Sisa {product.stock}</span> : <span className="num-tabular text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/95 text-zinc-600 border border-border">Stok {product.stock}</span>}
        </div>
      </div>
      <div className="p-3 flex-1 flex flex-col justify-between w-full">
        <div>
          <span className="font-mono text-[10px] text-muted block mb-0.5">{product.sku}</span>
          <h3 className="text-xs sm:text-sm font-medium text-ink leading-snug line-clamp-2">{product.name}</h3>
        </div>
        <div className="pt-2.5 mt-2.5 border-t border-zinc-100 flex items-center justify-between">
          <span className="num-tabular text-xs sm:text-sm font-semibold text-ink">{formatRp(product.price)}</span>
          <span className={`text-[11px] font-medium ${qtyInCart > 0 ? "text-accent font-semibold" : "text-muted group-hover:text-ink"}`}>+ Tambah</span>
        </div>
      </div>
    </button>
  );
}
