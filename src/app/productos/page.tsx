import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { listProductsPage, type ProductSort } from "@/lib/products";
import { CATEGORIES, categoryLabel } from "@/lib/format";
import { ProductCard, ProductGridSkeleton } from "@/components/product-card";

export const metadata: Metadata = { title: "Catálogo" };

const PER_PAGE = 6;

const SORTS: { id: ProductSort; label: string }[] = [
  { id: "relevancia", label: "Destacados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
];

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
  const sort = SORTS.find((s) => s.id === sp.orden)?.id ?? "relevancia";
  const requested = typeof sp.pagina === "string" ? Number.parseInt(sp.pagina, 10) : 1;
  const { products, total, page, pageCount } = await listProductsPage({
    q,
    category: cat,
    page: Number.isFinite(requested) ? requested : 1,
    perPage: PER_PAGE,
    sort,
  });

  // Enlace al catálogo conservando búsqueda, categoría y orden. Cambiar
  // cualquier filtro u orden vuelve a la página 1.
  const catalogHref = (next: { cat?: string; sort?: ProductSort; page?: number }) => {
    const c = next.cat ?? cat;
    const o = next.sort ?? sort;
    const n = next.page ?? 1;
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (c) params.set("cat", c);
    if (o !== "relevancia") params.set("orden", o);
    if (n > 1) params.set("pagina", String(n));
    return `/productos${params.size ? `?${params}` : ""}`;
  };
  const pageHref = (n: number) => catalogHref({ page: n });

  const chip = (id: string, label: string) => {
    const active = cat === id;
    return (
      <Link
        key={id || "all"}
        href={catalogHref({ cat: id })}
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
        {sort !== "relevancia" && <input type="hidden" name="orden" value={sort} />}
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
          {SORTS.map((s) =>
            s.id === sort ? (
              <span key={s.id} aria-current="true" className="rounded-full bg-slate-900 px-3 py-1.5 font-medium text-white">
                {s.label}
              </span>
            ) : (
              <Link
                key={s.id}
                href={catalogHref({ sort: s.id })}
                className="rounded-full bg-white px-3 py-1.5 font-medium text-slate-700 ring-1 ring-slate-200 transition hover:ring-slate-300"
              >
                {s.label}
              </Link>
            ),
          )}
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

      {pageCount > 1 && <Pagination page={page} pageCount={pageCount} href={pageHref} />}
    </>
  );
}

function Pagination({
  page,
  pageCount,
  href,
}: {
  page: number;
  pageCount: number;
  href: (n: number) => string;
}) {
  const base = "flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-medium transition";
  const idle = "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300";
  const disabled = "bg-white text-slate-300 ring-1 ring-slate-100";

  return (
    <nav aria-label="Paginación" className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={href(page - 1)} className={`${base} ${idle}`} rel="prev">
          ← Anterior
        </Link>
      ) : (
        <span className={`${base} ${disabled}`} aria-disabled="true">← Anterior</span>
      )}

      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${base} bg-slate-900 text-white`}>
            {n}
          </span>
        ) : (
          <Link key={n} href={href(n)} className={`${base} ${idle}`}>
            {n}
          </Link>
        ),
      )}

      {page < pageCount ? (
        <Link href={href(page + 1)} className={`${base} ${idle}`} rel="next">
          Siguiente →
        </Link>
      ) : (
        <span className={`${base} ${disabled}`} aria-disabled="true">Siguiente →</span>
      )}
    </nav>
  );
}
