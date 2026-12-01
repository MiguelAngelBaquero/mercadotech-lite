// Estado del catálogo en la URL: q, cat, orden, pagina.
// Compartido entre servidor y cliente (sin "server-only").

export const SORTS = [
  { id: "", label: "Destacados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
] as const;

export type SortId = (typeof SORTS)[number]["id"];

export function parseSort(value: unknown): SortId {
  return SORTS.find((s) => s.id === value)?.id ?? "";
}

export type CatalogState = {
  q?: string;
  cat?: string;
  orden?: SortId;
  pagina?: number;
};

/** Arma el enlace a /productos omitiendo los valores por defecto. */
export function catalogHref({ q, cat, orden, pagina }: CatalogState): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (cat) params.set("cat", cat);
  if (orden) params.set("orden", orden);
  if (pagina && pagina > 1) params.set("pagina", String(pagina));
  return `/productos${params.size ? `?${params}` : ""}`;
}
