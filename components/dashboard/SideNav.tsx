import type { CartItem } from "../../types/pos";
import CartList from "./CartList";
import PaymentPanel, { type PaymentPanelProps } from "./PaymentPanel";

type SideNavProps = PaymentPanelProps & {
  cart: CartItem[];
  transactionCode: string;
  onReset: () => void;
  onUpdate: (id: number, delta: number) => void;
};

export default function SideNav({ cart, transactionCode, onReset, onUpdate, ...paymentProps }: SideNavProps) {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  return (
    <aside className="w-full lg:w-[410px] xl:w-[440px] bg-surface flex flex-col shrink-0 h-[52vh] lg:h-auto">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-ink">Pesanan Aktif</h2>
            <span className="num-tabular text-[11px] font-semibold px-1.5 py-0.5 rounded bg-zinc-100 text-ink border border-border">{totalItems} item</span>
          </div>
          <p className="num-tabular text-[11px] text-muted mt-0.5">{transactionCode}</p>
        </div>
        <button type="button" disabled={!cart.length} onClick={onReset} className="text-xs font-medium text-muted hover:text-red-600 px-2.5 py-1.5 rounded-md hover:bg-red-50 transition-colors disabled:opacity-40 disabled:pointer-events-none">Kosongkan</button>
      </div>
      <CartList cart={cart} onUpdate={onUpdate} />
      <PaymentPanel {...paymentProps} />
    </aside>
  );
}
