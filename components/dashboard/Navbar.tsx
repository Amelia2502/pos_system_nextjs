import { useEffect, useRef } from "react";

type NavbarProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
};

export default function Navbar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}: NavbarProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (
        event.key === "/" &&
        !(
          target instanceof HTMLElement &&
          (target.matches("input, textarea, select") ||
            target.isContentEditable)
        )
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <nav
      className="bg-surface border-b border-border p-4 space-y-3 shrink-0"
      aria-label="Pencarian dan kategori produk"
    >
      <div className="flex items-center gap-2.5">
        <div className="relative flex-1">
          <svg
            className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref={searchRef}
            type="text"
            aria-label="Cari produk"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari nama barang atau scan kode SKU / barcode..."
            className="w-full h-10 pl-10 pr-16 text-sm bg-canvas border border-border rounded-lg text-ink placeholder:text-muted focus:outline-none focus:bg-surface focus:border-accent transition-colors"
          />
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-mono text-muted bg-surface border border-border rounded absolute right-2.5 top-1/2 -translate-y-1/2">
            /
          </kbd>
        </div>
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
              searchRef.current?.focus();
            }}
            className="h-10 px-3 text-xs font-medium text-muted hover:text-ink border border-border rounded-lg bg-surface"
          >
            Reset
          </button>
        )}
      </div>
      <div className="flex items-center gap-1.5 overflow-x-auto thin-scroll pb-0.5">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap border transition-colors ${
              selectedCategory === category
                ? "bg-accent text-white border-accent"
                : "bg-surface text-zinc-600 border-border hover:border-zinc-400 hover:text-ink"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </nav>
  );
}