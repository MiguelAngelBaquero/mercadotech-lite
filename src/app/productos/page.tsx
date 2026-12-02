import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { countProducts, listProducts } from "@/lib/products";
import { CATEGORIES, categoryLabel } from "@/lib/format";
import { CATALOG_SORTS, catalogHref } from "@/lib/catalog";
import { CATALOG_PAGE_SIZE } from "@/lib/constants/catalog";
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
      <ProductGridSkeleton count={CATALOG_PAGE_SIZE} />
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
  const orden = CATALOG_SORTS.find((s) => s.id === sp.orden)?.id ?? "";
  const requested = typeof sp.pagina === "string" && /^\d+$/.test(sp.pagina) ? Number(sp.pagina) : 1;

  const total = await countProducts({ q, category: cat });
  const pageCount = Math.max(1, Math.ceil(total / CATALOG_PAGE_SIZE));
  // Una página que no existe (?pagina=0, ?pagina=99) muestra la más cercana.
  const pagina = Math.min(Math.max(requested, 1), pageCount);
  const products = await listProducts({
    q,
    category: cat,
    sort: orden,
    limit: CATALOG_PAGE_SIZE,
    offset: (pagina - 1) * CATALOG_PAGE_SIZE,
  });

  // Cambiar búsqueda, categoría u orden vuelve a la página 1; pasar de página
  // conserva todo lo demás.
  const pageHref = (n: number) => catalogHref({ q, cat, orden, pagina: n });

  const chip = (id: string, label: string) => {
    const active = cat === id;
    return (
      <Link
        key={id || "all"}
        href={catalogHref({ q, cat: id, orden })}
        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
          active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
        }`}
      >
        {label}
      </Link>
    );
  };

  const step = (to: number, label: ReactNode) => {
    const base = "inline-flex h-10 shrink-0 items-center gap-1 rounded-xl bg-white px-4 text-sm font-semibold ring-1 ring-slate-200";
    return to >= 1 && to <= pageCount ? (
      <Link href={pageHref(to)} className={`${base} text-slate-700 transition hover:ring-slate-300`}>
        {label}
      </Link>
    ) : (
      <span aria-disabled="true" className={`${base} cursor-not-allowed text-slate-300`}>
        {label}
      </span>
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

      <div className="mb-4 mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          {total} {total === 1 ? "producto" : "productos"}
          {cat && <> en <strong>{categoryLabel(cat)}</strong></>}
          {q && <> para «{q}»</>}
        </p>
        {total > 0 && (
          <div className="flex max-w-full items-center gap-2 text-sm">
            <span className="hidden text-slate-500 sm:inline">Ordenar por</span>
            <div
              role="group"
              aria-label="Ordenar por"
              className="flex max-w-full overflow-x-auto rounded-xl bg-white p-1 ring-1 ring-slate-200"
            >
              {CATALOG_SORTS.map((s) => (
                <Link
                  key={s.id || "destacados"}
                  href={catalogHref({ q, cat, orden: s.id })}
                  aria-current={orden === s.id ? "true" : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 font-medium transition ${
                    orden === s.id ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {total === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-semibold">No encontramos productos.</p>
          <Link href={catalogHref({ orden })} className="mt-2 inline-block text-sm text-brand-600 hover:underline">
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
        <nav aria-label="Paginación" className="mt-8 flex items-center justify-between gap-2 sm:justify-center">
          {step(pagina - 1, <><span aria-hidden="true">←</span> Anterior</>)}
          <p className="text-sm text-slate-600 sm:hidden">
            Página {pagina} de {pageCount}
          </p>
          <div className="hidden flex-wrap justify-center gap-1 sm:flex">
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={pageHref(n)}
                aria-current={n === pagina ? "page" : undefined}
                className={`grid h-10 min-w-10 place-items-center rounded-xl px-3 text-sm font-semibold transition ${
                  n === pagina
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300"
                }`}
              >
                {n}
              </Link>
            ))}
          </div>
          {step(pagina + 1, <>Siguiente <span aria-hidden="true">→</span></>)}
        </nav>
      )}
    </>
  );
}
