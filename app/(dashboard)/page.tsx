import { Suspense } from "react";
import Dashboard from "../../components/dashboard/Dashboard";
import { getCategories, getProducts } from "../../data/products";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Dashboard POS System Retail",
    description: "Welcome dashboard POS System Retail",
    // openGraph: {title: "", images: "" },
  }
}

async function Catalog() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <Dashboard
      products={products}
      categories={["Semua", ...categories.map((category) => category.name)]}
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={<p className="p-6 text-sm text-muted">Memuat katalog...</p>}
    >
      <Catalog />
    </Suspense>
  );
}