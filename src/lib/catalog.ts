// Estado del catálogo en la URL: /productos?q=…&cat=…&orden=…&pagina=…
// Se comparte entre servidor y cliente: no toca la base.

/** Órdenes del catálogo. El primero ("") es el predeterminado y no va en la URL. */
export const CATALOG_SORTS = [
  { id: "", label: "Destacados" },
  { id: "precio-asc", label: "Menor precio" },
  { id: "precio-desc", label: "Mayor precio" },
] as const;

export type CatalogSort = (typeof CATALOG_SORTS)[number]["id"];

/**
 * Arma un enlace al catálogo. Lo que está en su valor por defecto (sin búsqueda,
 * todas las categorías, orden destacados, página 1) no se escribe en la URL.
 */
export function catalogHref({
  q,
  cat,
  orden,
  pagina,
}: {
  q?: string;
  cat?: string;
  orden?: CatalogSort;
  pagina?: number;
} = {}): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (cat) params.set("cat", cat);
  if (orden) params.set("orden", orden);
  if (pagina && pagina > 1) params.set("pagina", String(pagina));
  return `/productos${params.size ? `?${params}` : ""}`;
}
