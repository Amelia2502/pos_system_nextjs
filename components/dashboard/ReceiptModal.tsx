import type { Receipt } from "../../types/pos";
import { formatRp } from "../../lib/pos";

export default function ReceiptModal({ receipt, onClose }: { receipt: Receipt; onClose: () => void }) {
  return (
    <div role="dialog" aria-modal="true" aria-label="Struk transaksi berhasil" className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-surface border border-border rounded-xl w-full max-w-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-zinc-50">
          <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-600" />Transaksi Berhasil</span>
          <button type="button" onClick={onClose} className="text-xs text-muted hover:text-ink">Tutup</button>
        </div>
        <div id="receipt-printable" className="p-5 space-y-4 text-xs">
          <div className="text-center border-b border-dashed border-zinc-300 pb-3">
            <p className="font-bold text-sm text-ink">KASSAPOS RITEL</p>
            <p className="text-muted text-[11px] mt-0.5">Jl. Sudirman No. 42 • Cabang 01</p>
            <p className="num-tabular text-[11px] text-muted mt-1">{receipt.code} • Metode: {receipt.paymentMethod}</p>
          </div>
          <div className="space-y-1.5 border-b border-dashed border-zinc-300 pb-3">
            {receipt.items.map(({ product, qty }) => (
              <div key={product.id} className="flex justify-between gap-2">
                <span className="text-ink">{product.name} <span className="text-muted">x{qty}</span></span>
                <span className="num-tabular text-ink font-medium">{formatRp(product.price * qty)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-muted"><span>Subtotal</span><span className="num-tabular">{formatRp(receipt.subtotal)}</span></div>
            <div className="flex justify-between text-muted"><span>PPN (11%)</span><span className="num-tabular">{formatRp(receipt.tax)}</span></div>
            <div className="flex justify-between font-bold text-ink pt-1"><span>Total</span><span className="num-tabular">{formatRp(receipt.total)}</span></div>
            <div className="flex justify-between text-muted pt-1"><span>Dibayar ({receipt.paymentMethod})</span><span className="num-tabular text-ink">{formatRp(receipt.paidAmount)}</span></div>
            <div className="flex justify-between font-semibold text-emerald-700"><span>Kembalian</span><span className="num-tabular">{formatRp(receipt.changeAmount)}</span></div>
          </div>
          <p className="text-center text-[11px] text-muted pt-2">Terima kasih atas kunjungan Anda</p>
        </div>
        <div className="p-4 border-t border-border bg-zinc-50 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => window.print()} className="h-9 rounded-lg border border-border bg-surface text-xs font-medium text-ink hover:bg-zinc-100 transition-colors">Cetak Struk</button>
          <button type="button" onClick={onClose} className="h-9 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-zinc-800 transition-colors">Transaksi Baru</button>
        </div>
      </div>
    </div>
  );
}
