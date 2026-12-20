import type { PaymentMethod, Totals } from "../../types/pos";
import { formatRp } from "../../lib/pos";

export type PaymentPanelProps = {
  totals: Totals;
  paymentMethod: PaymentMethod;
  cashReceived: number;
  onPaymentChange: (method: PaymentMethod) => void;
  onCashChange: (cash: number) => void;
  onCheckout: () => void;
};

const methods: { value: PaymentMethod; label: string }[] = [
  { value: "TUNAI", label: "Tunai" },
  { value: "QRIS", label: "QRIS" },
  { value: "DEBIT", label: "Kartu Debit" },
];

export default function PaymentPanel({ totals: { subtotal, tax, total }, paymentMethod, cashReceived, onPaymentChange, onCashChange, onCheckout }: PaymentPanelProps) {
  const change = cashReceived - total;
  const cashActive = paymentMethod === "TUNAI";
  const checkoutDisabled = total === 0 || (cashActive && cashReceived < total);
  const changeText = total === 0 || cashReceived === 0 ? "Rp 0" : change < 0 ? "Kurang " + formatRp(-change) : formatRp(change);
  const chipClass = "h-7 text-[11px] font-mono font-medium rounded border border-border bg-surface text-ink hover:bg-zinc-100 transition-colors";
  return (
    <div className="border-t border-border bg-zinc-50/70 p-4 space-y-3.5 shrink-0">
      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between text-muted"><span>Subtotal</span><span className="num-tabular text-ink font-medium">{formatRp(subtotal)}</span></div>
        <div className="flex justify-between text-muted"><span>PPN (11%)</span><span className="num-tabular text-ink font-medium">{formatRp(tax)}</span></div>
        <div className="pt-2 border-t border-border flex items-baseline justify-between"><span className="text-sm font-semibold text-ink">Total Tagihan</span><span className="num-tabular text-xl font-bold text-ink tracking-tight">{formatRp(total)}</span></div>
      </div>
      <div className="space-y-1.5">
        <p className="block text-[11px] font-medium uppercase tracking-wider text-muted">Metode Pembayaran</p>
        <div className="grid grid-cols-3 gap-1.5">
          {methods.map(({ value, label }) => <button key={value} type="button" aria-pressed={value === paymentMethod} onClick={() => onPaymentChange(value)} className={`h-9 text-xs font-medium rounded-lg border transition-colors ${value === paymentMethod ? "border-accent bg-accent text-white" : "border-border bg-surface text-ink hover:border-zinc-400"}`}>{label}</button>)}
        </div>
      </div>
      {cashActive && (
        <div className="space-y-2 pt-0.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1 min-w-0">
              <span className="text-xs font-mono text-muted absolute left-3 top-1/2 -translate-y-1/2">Rp</span>
              <input type="number" aria-label="Uang diterima" min="0" step="500" value={cashReceived || ""} onChange={(event) => onCashChange(Math.max(0, Number(event.target.value) || 0))} placeholder="Uang diterima" className="num-tabular w-full h-9 pl-9 pr-3 text-sm font-semibold bg-surface border border-border rounded-lg text-ink focus:outline-none focus:border-accent" />
            </div>
            <div className="px-3 h-9 rounded-lg border border-border bg-surface flex items-center justify-between gap-2 min-w-[140px]">
              <span className="text-[11px] text-muted">Kembali</span>
              <span className={`num-tabular text-xs font-bold ${total === 0 || !cashReceived ? "text-muted" : change < 0 ? "text-red-600" : "text-emerald-600"}`}>{changeText}</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <button type="button" onClick={() => total > 0 && onCashChange(total)} className={chipClass}>Uang Pas</button>
            <button type="button" onClick={() => onCashChange(50000)} className={chipClass}>50.000</button>
            <button type="button" onClick={() => onCashChange(100000)} className={chipClass}>100.000</button>
          </div>
        </div>
      )}
      <button type="button" onClick={onCheckout} disabled={checkoutDisabled} className="w-full h-11 rounded-lg bg-accent text-white text-sm font-semibold tracking-tight hover:bg-zinc-800 disabled:bg-zinc-200 disabled:text-zinc-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">Selesaikan Pembayaran</button>
    </div>
  );
}
