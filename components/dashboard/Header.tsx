"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [clock, setClock] = useState("--:--");

  useEffect(() => {
    function updateClock() {
      setClock(new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Jakarta",
      }).format(new Date()).replace(".", ":"));
    }
    updateClock();
    const timer = setInterval(updateClock, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-14 bg-surface border-b border-border px-4 lg:px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-accent text-white flex items-center justify-center font-mono font-bold text-sm tracking-tight">KP</div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm tracking-tight text-ink">KassaPOS Ritel</span>
          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-border">TOKO CABANG 01</span>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs text-muted">
        <div className="hidden sm:flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Kasir: <strong className="font-medium text-ink">Raka Pratama</strong></span>
        </div>
        <span className="hidden md:inline text-zinc-300">|</span>
        <span className="num-tabular text-zinc-600 font-medium">{clock} WIB</span>
      </div>
    </header>
  );
}
