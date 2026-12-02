import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { listCatalogPage } from "@/lib/products";
import {
  CATALOG_PAGE_SIZE,
  CATALOG_SORTS,
  catalogHref,
  type CatalogState,
} from "@/lib/constants/catalog";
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
  const orden = CATALOG_SORTS.find((o) => o.id && o.id === sp.orden)?.id ?? "";
  const requested = typeof sp.pagina === "string" ? Number.parseInt(sp.pagina, 10) : 1;
  const firstTry = Number.isFinite(requested) && requested > 0 ? requested : 1;

  let { products, total } = await listCatalogPage({
    q, category: cat, sort: orden, page: firstTry, pageSize: CATALOG_PAGE_SIZE,
  });
  const totalPages = Math.max(1, Math.ceil(total / CATALOG_PAGE_SIZE));
  const pagina = Math.min(firstTry, totalPages);
  if (pagina !== firstTry) {
    ({ products, total } = await listCatalogPage({
      q, category: cat, sort: orden, page: pagina, pageSize: CATALOG_PAGE_SIZE,
    }));
  }
  const state: CatalogState = { q, cat, orden, pagina };

  const chip = (id: string, label: string) => {
    const active = cat === id;
    return (
      <Link
        key={id || "all"}
        href={catalogHref(state, { cat: id, pagina: 1 })}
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
        {orden && <input type="hidden" name="orden" value={orden} />}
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

      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-500">Ordenar:</span>
        {CATALOG_SORTS.map((o) => (
          <Link
            key={o.id || "default"}
            href={catalogHref(state, { orden: o.id, pagina: 1 })}
            aria-current={orden === o.id ? "true" : undefined}
            className={`rounded-full px-3 py-1 ${
              orden === o.id ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
            }`}
          >
            {o.label}
          </Link>
        ))}
      </div>

      <p className="mb-4 mt-4 text-sm text-slate-500">
        {total} {total === 1 ? "producto" : "productos"}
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

      {totalPages > 1 && (
        <nav aria-label="Paginación" className="mt-8 flex items-center justify-center gap-2 text-sm">
          {pagina > 1 ? (
            <Link href={catalogHref(state, { pagina: pagina - 1 })} className="rounded-lg px-3 py-2 ring-1 ring-slate-200 hover:ring-slate-300">
              ← Anterior
            </Link>
          ) : (
            <span className="rounded-lg px-3 py-2 text-slate-300 ring-1 ring-slate-100">← Anterior</span>
          )}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={catalogHref(state, { pagina: n })}
              aria-current={n === pagina ? "page" : undefined}
              className={`rounded-lg px-3 py-2 ${
                n === pagina ? "bg-slate-900 text-white" : "ring-1 ring-slate-200 hover:ring-slate-300"
              }`}
            >
              {n}
            </Link>
          ))}
          {pagina < totalPages ? (
            <Link href={catalogHref(state, { pagina: pagina + 1 })} className="rounded-lg px-3 py-2 ring-1 ring-slate-200 hover:ring-slate-300">
              Siguiente →
            </Link>
          ) : (
            <span className="rounded-lg px-3 py-2 text-slate-300 ring-1 ring-slate-100">Siguiente →</span>
          )}
        </nav>
      )}
    </>
  );
}
