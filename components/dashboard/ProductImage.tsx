import { useState } from "react";
import type { Products } from "../../types/pos";

function fallbackImage(sku: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#F4F4F5"/>
      <rect x="164" y="102" width="72" height="72" rx="12" fill="#E4E4E7"/>
      <path d="M186 138h28M200 124v28" stroke="#71717A" stroke-width="2.5" stroke-linecap="round"/>
      <text x="200" y="202" font-family="monospace" font-size="15" font-weight="600" fill="#71717A" text-anchor="middle">${sku}</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

export default function ProductImage({ product, className = "" }: { product: Products; className?: string }) {
  const [src, setSrc] = useState(product.thumbnail);
  // External demo images; native img avoids requiring remotePatterns in an existing project.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={product.name} loading="lazy" onError={() => setSrc(fallbackImage(product.sku))} className={className} />;
}
