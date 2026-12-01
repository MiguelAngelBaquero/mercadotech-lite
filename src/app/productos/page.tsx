import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { listProductsPage } from "@/lib/products";
import {
  CATALOG_PAGE_SIZE,
  CATALOG_SORTS,
  SEARCH_MAX_LENGTH,
  type CatalogSort,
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

type CatalogState = { q: string; cat: string; orden: CatalogSort; pagina: number };

// Arma los enlaces del catálogo conservando el estado de la URL. Cambiar
// búsqueda, categoría u orden vuelve a la página 1 salvo que se pida otra.
function catalogHref(state: CatalogState, changes: Partial<CatalogState>): string {
  const next = { ...state, pagina: 1, ...changes };
  const params = new URLSearchParams();
  if (next.q) params.set("q", next.q);
  if (next.cat) params.set("cat", next.cat);
  if (next.orden) params.set("orden", next.orden);
  if (next.pagina > 1) params.set("pagina", String(next.pagina));
  return `/productos${params.size ? `?${params}` : ""}`;
}

async function Catalog({
  searchParams,
}: {
  searchParams: PageProps<"/productos">["searchParams"];
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, SEARCH_MAX_LENGTH) : "";
  const cat = typeof sp.cat === "string" && CATEGORIES.some((c) => c.id === sp.cat) ? sp.cat : "";
  const orden = CATALOG_SORTS.find((s) => s.id === sp.orden)?.id ?? "";
  const requestedPage = typeof sp.pagina === "string" ? Number.parseInt(sp.pagina, 10) : 1;

  const { products, total, page, pageCount } = await listProductsPage({
    q,
    category: cat,
    sort: orden,
    page: Number.isFinite(requestedPage) ? requestedPage : 1,
    pageSize: CATALOG_PAGE_SIZE,
  });
  const state: CatalogState = { q, cat, orden, pagina: page };

  const chip = (id: string, label: string) => {
    const active = cat === id;
    return (
      <Link
        key={id || "all"}
        href={catalogHref(state, { cat: id })}
        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
          active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
        }`}
      >
        {label}
      </Link>
    );
  };

  const pageLink = (target: number, label: string, ariaLabel?: string) =>
    target < 1 || target > pageCount ? (
      <span
        key={label}
        aria-disabled="true"
        className="rounded-lg px-3 py-2 text-sm text-slate-300 ring-1 ring-slate-100"
      >
        {label}
      </span>
    ) : (
      <Link
        key={label}
        href={catalogHref(state, { pagina: target })}
        aria-label={ariaLabel}
        aria-current={target === page && !ariaLabel ? "page" : undefined}
        className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
          target === page && !ariaLabel
            ? "bg-slate-900 text-white"
            : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
        }`}
      >
        {label}
      </Link>
    );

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

      <div className="mb-4 mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          {total} {total === 1 ? "producto" : "productos"}
          {cat && <> en <strong>{categoryLabel(cat)}</strong></>}
          {q && <> para «{q}»</>}
          {pageCount > 1 && <> · página {page} de {pageCount}</>}
        </p>
        <nav aria-label="Ordenar" className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">Ordenar:</span>
          {CATALOG_SORTS.map((s) => (
            <Link
              key={s.id || "default"}
              href={catalogHref(state, { orden: s.id })}
              aria-current={orden === s.id ? "true" : undefined}
              className={`rounded-full px-3 py-1 font-medium transition ${
                orden === s.id
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
              }`}
            >
              {s.label}
            </Link>
          ))}
        </nav>
      </div>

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

      {pageCount > 1 && (
        <nav aria-label="Paginación" className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {pageLink(page - 1, "← Anterior", "Página anterior")}
          {Array.from({ length: pageCount }, (_, i) => pageLink(i + 1, String(i + 1)))}
          {pageLink(page + 1, "Siguiente →", "Página siguiente")}
        </nav>
      )}
    </>
  );
}
