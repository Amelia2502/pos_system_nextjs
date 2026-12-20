import type { CartItem as CartItemType } from "../../types/pos";
import { formatRp } from "../../lib/pos";
import ProductImage from "./ProductImage";

export default function CartItem({
  item: { product, qty },
  onUpdate,
}: {
  item: CartItemType;
  onUpdate: (id: number, delta: number) => void;
}) {
  const buttonStyle =
    "w-7 h-7 rounded-md border border-border bg-canvas hover:bg-zinc-200 disabled:opacity-40 text-ink flex items-center justify-center text-sm font-medium transition-colors";
  return (
    <div className="px-4 py-3 flex items-center justify-between gap-2.5 bg-surface">
      <div className="w-10 h-10 rounded-md border border-border bg-zinc-100 overflow-hidden shrink-0">
        <ProductImage
          product={product}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-ink truncate">{product.name}</p>
        <p className="num-tabular text-[11px] text-muted mt-0.5">
          {formatRp(product.price)} × {qty}
        </p>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={() => onUpdate(product.id, -1)}
          className={buttonStyle}
          aria-label={`Kurangi ${product.name}`}
        >
          −
        </button>
        <span className="num-tabular w-5 text-center text-xs font-semibold text-ink">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => onUpdate(product.id, 1)}
          disabled={qty >= product.stock}
          className={buttonStyle}
          aria-label={`Tambah ${product.name}`}
        >
          +
        </button>
      </div>
      <div className="text-right min-w-[74px] shrink-0">
        <p className="num-tabular text-xs font-semibold text-ink">
          {formatRp(product.price * qty)}
        </p>
      </div>
    </div>
  );
}
