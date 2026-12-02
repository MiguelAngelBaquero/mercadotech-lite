import Link from "next/link";
import type { Product } from "@/lib/products";
import { categoryLabel, formatPrice } from "@/lib/format";
import { ProductArt } from "./product-art";
import { QuickAdd } from "./add-to-cart";

export function toCartItem(p: Product) {
  return {
    productId: p.id,
    slug: p.slug,
    name: p.name,
    brand: p.brand,
    category: p.category,
    priceCents: p.price_cents,
    imageUrl: p.image_url,
    stock: p.stock,
  };
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-200/70">
      <Link href={`/productos/${product.slug}`} className="relative block aspect-[4/3]">
        <ProductArt
          category={product.category}
          name={product.name}
          imageUrl={product.image_url}
          className="transition duration-500 group-hover:scale-105"
        />
        {product.stock > 0 && product.stock <= 5 && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-amber-700 backdrop-blur">
            ¡Últimas {product.stock}!
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white">
            Agotado
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {product.brand} · {categoryLabel(product.category)}
          </p>
          <Link href={`/productos/${product.slug}`}>
            <h3 className="mt-1 line-clamp-2 font-semibold leading-snug text-slate-900 hover:text-brand-600">
              {product.name}
            </h3>
          </Link>
        </div>
        <p className="text-lg font-bold tracking-tight">{formatPrice(product.price_cents)}</p>
        <QuickAdd item={toCartItem(product)} />
      </div>
    </article>
  );
}

export function ProductGridSkeleton({
  count = 8,
  className = "lg:grid-cols-4",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-5 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card overflow-hidden">
          <div className="aspect-[4/3] animate-pulse bg-slate-200" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
