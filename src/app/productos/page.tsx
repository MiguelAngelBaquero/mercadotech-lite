import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { listProducts } from "@/lib/products";
import { CATEGORIES, categoryLabel } from "@/lib/format";
import { ProductCard, ProductGridSkeleton } from "@/components/product-card";

export const metadata: Metadata = { title: "Catálogo" };

export default function CatalogPage({ searchParams }: PageProps<"/productos">) {
  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Catálogo</h1>
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function CatalogSkeleton() {
  return (
    <div className="mt-6 space-y-6">
      <div className="h-12 animate-pulse rounded-xl bg-slate-200" />
      <ProductGridSkeleton />
    </div>
  );
}

async function Catalog({
  searchParams,
}: {
  searchParams: PageProps<"/productos">["searchParams"];
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const cat = typeof sp.cat === "string" && CATEGORIES.some((c) => c.id === sp.cat) ? sp.cat : "";
  const products = await listProducts({ q, category: cat });

  const chip = (id: string, label: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (id) params.set("cat", id);
    const active = cat === id;
    return (
      <Link
        key={id || "all"}
        href={`/productos${params.size ? `?${params}` : ""}`}
        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
          active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <>
      <form action="/productos" className="mt-6 flex gap-2">
        {cat && <input type="hidden" name="cat" value={cat} />}
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Buscar productos o marcas…"
          className="input"
          aria-label="Buscar"
        />
        <button className="btn-primary">Buscar</button>
      </form>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {chip("", "Todo")}
        {CATEGORIES.map((c) => chip(c.id, c.label))}
      </div>

      <p className="mb-4 mt-4 text-sm text-slate-500">
        {products.length} {products.length === 1 ? "producto" : "productos"}
        {cat && <> en <strong>{categoryLabel(cat)}</strong></>}
        {q && <> para «{q}»</>}
      </p>

      {products.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-semibold">No encontramos productos.</p>
          <Link href="/productos" className="mt-2 inline-block text-sm text-brand-600 hover:underline">
            Ver todo el catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
