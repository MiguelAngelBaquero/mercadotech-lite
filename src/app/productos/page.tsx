import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { listCatalog } from "@/lib/products";
import { CATEGORIES, categoryLabel } from "@/lib/format";
import { DEFAULT_SORT, SORT_OPTIONS, type CatalogSortId } from "@/lib/constants/catalog";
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

type CatalogState = { q: string; cat: string; orden: CatalogSortId; pagina: number };

/** Arma la URL del catálogo. Los valores por defecto no ensucian la URL. */
function catalogHref(state: CatalogState): string {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat) params.set("cat", state.cat);
  if (state.orden !== DEFAULT_SORT) params.set("orden", state.orden);
  if (state.pagina > 1) params.set("pagina", String(state.pagina));
  return `/productos${params.size ? `?${params}` : ""}`;
}

async function Catalog({
  searchParams,
}: {
  searchParams: PageProps<"/productos">["searchParams"];
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const cat = typeof sp.cat === "string" && CATEGORIES.some((c) => c.id === sp.cat) ? sp.cat : "";
  const orden = SORT_OPTIONS.find((o) => o.id === sp.orden)?.id ?? DEFAULT_SORT;
  const pedida = typeof sp.pagina === "string" && /^\d+$/.test(sp.pagina) ? Number(sp.pagina) : 1;

  const { products, total, page, totalPages } = await listCatalog({
    q,
    category: cat,
    sort: orden,
    page: pedida,
  });
  const state = { q, cat, orden, pagina: page };

  const chip = (id: string, label: string) => {
    const active = cat === id;
    return (
      <Link
        key={id || "all"}
        href={catalogHref({ ...state, cat: id, pagina: 1 })}
        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
          active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
        }`}
      >
        {label}
      </Link>
    );
  };

  const linkClass = "btn-ghost";

  return (
    <>
      <form action="/productos" className="mt-6 flex gap-2">
        {cat && <input type="hidden" name="cat" value={cat} />}
        {orden !== DEFAULT_SORT && <input type="hidden" name="orden" value={orden} />}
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
        </p>
        <form action="/productos" className="flex items-center gap-2 text-sm">
          {q && <input type="hidden" name="q" value={q} />}
          {cat && <input type="hidden" name="cat" value={cat} />}
          <label htmlFor="orden" className="text-slate-500">Ordenar por</label>
          <select id="orden" name="orden" defaultValue={orden} className="input py-1.5">
            {SORT_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
          <button className="btn-ghost">Aplicar</button>
        </form>
      </div>

      {products.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-semibold">No encontramos productos.</p>
          <Link href="/productos" className="mt-2 inline-block text-sm text-brand-600 hover:underline">
            Ver todo el catálogo
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Paginación" className="mt-8 flex items-center justify-center gap-4 text-sm">
              {page > 1 ? (
                <Link href={catalogHref({ ...state, pagina: page - 1 })} className={linkClass}>
                  ← Anterior
                </Link>
              ) : (
                <span className={`${linkClass} opacity-40`} aria-disabled="true">← Anterior</span>
              )}
              <span className="text-slate-500">
                Página {page} de {totalPages}
              </span>
              {page < totalPages ? (
                <Link href={catalogHref({ ...state, pagina: page + 1 })} className={linkClass}>
                  Siguiente →
                </Link>
              ) : (
                <span className={`${linkClass} opacity-40`} aria-disabled="true">Siguiente →</span>
              )}
            </nav>
          )}
        </>
      )}
    </>
  );
}
