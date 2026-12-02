import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { listCatalogPage } from "@/lib/products";
import { CATEGORIES, categoryLabel } from "@/lib/format";
import {
  CATALOG_PAGE_SIZE,
  CATALOG_SORTS,
  DEFAULT_CATALOG_SORT,
  type CatalogSortId,
} from "@/lib/constants/catalog";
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
      <ProductGridSkeleton count={CATALOG_PAGE_SIZE} className="lg:grid-cols-3" />
    </div>
  );
}

type CatalogState = {
  q: string;
  cat: string;
  orden: CatalogSortId;
  pagina: number;
};

// Todos los enlaces del catálogo se arman aquí. Lo que vale lo por defecto no
// se escribe en la URL. Cambiar búsqueda, categoría u orden no pasa `pagina`,
// así que siempre vuelve a la página 1.
function catalogHref(state: Partial<CatalogState>): string {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat) params.set("cat", state.cat);
  if (state.orden && state.orden !== DEFAULT_CATALOG_SORT) params.set("orden", state.orden);
  if (state.pagina && state.pagina > 1) params.set("pagina", String(state.pagina));
  const qs = params.toString();
  return qs ? `/productos?${qs}` : "/productos";
}

async function Catalog({
  searchParams,
}: {
  searchParams: PageProps<"/productos">["searchParams"];
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const cat = typeof sp.cat === "string" && CATEGORIES.some((c) => c.id === sp.cat) ? sp.cat : "";
  const orden = CATALOG_SORTS.find((s) => s.id === sp.orden)?.id ?? DEFAULT_CATALOG_SORT;
  const pedida = typeof sp.pagina === "string" && /^\d+$/.test(sp.pagina) ? Number(sp.pagina) : 1;

  // Si la URL pide una página que no existe, `page` queda en la última.
  const { products, total, page, totalPages } = await listCatalogPage({
    q,
    category: cat,
    sort: orden,
    page: pedida,
    perPage: CATALOG_PAGE_SIZE,
  });
  const base = { q, cat, orden };

  const chip = (key: string, href: string, label: string, active: boolean) => (
    <Link
      key={key}
      href={href}
      aria-current={active ? "page" : undefined}
      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
        active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <>
      <form action="/productos" className="mt-6 flex gap-2">
        {cat && <input type="hidden" name="cat" value={cat} />}
        {orden !== DEFAULT_CATALOG_SORT && <input type="hidden" name="orden" value={orden} />}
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
        {chip("todas", catalogHref({ q, orden }), "Todo", cat === "")}
        {CATEGORIES.map((c) =>
          chip(c.id, catalogHref({ q, cat: c.id, orden }), c.label, cat === c.id),
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-500">Ordenar por:</span>
        {CATALOG_SORTS.map((s) =>
          chip(s.id, catalogHref({ q, cat, orden: s.id }), s.label, orden === s.id),
        )}
      </div>

      <p className="mb-4 mt-4 text-sm text-slate-500">
        {total} {total === 1 ? "producto" : "productos"}
        {cat && <> en <strong>{categoryLabel(cat)}</strong></>}
        {q && <> para «{q}»</>}
      </p>

      {products.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-semibold">No encontramos productos.</p>
          <Link href={catalogHref({})} className="mt-2 inline-block text-sm text-brand-600 hover:underline">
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
            <nav
              aria-label="Paginación"
              className="mt-8 flex items-center justify-between gap-3 text-sm font-semibold"
            >
              {page > 1 ? (
                <Link href={catalogHref({ ...base, pagina: page - 1 })} className="text-brand-600 hover:underline">
                  ← Anterior
                </Link>
              ) : (
                <span className="text-slate-300">← Anterior</span>
              )}
              <p className="font-normal text-slate-500">
                Página {page} de {totalPages}
              </p>
              {page < totalPages ? (
                <Link href={catalogHref({ ...base, pagina: page + 1 })} className="text-brand-600 hover:underline">
                  Siguiente →
                </Link>
              ) : (
                <span className="text-slate-300">Siguiente →</span>
              )}
            </nav>
          )}
        </>
      )}
    </>
  );
}
