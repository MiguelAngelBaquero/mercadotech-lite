// Valores ajustables del catálogo (ver CLAUDE.md, "Valores ajustables").
export const CATALOG_PAGE_SIZE = 6;

export const CATALOG_SORTS = [
  { id: "", label: "Destacados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
] as const;

export type CatalogSort = (typeof CATALOG_SORTS)[number]["id"];

export type CatalogState = { q: string; cat: string; orden: CatalogSort; pagina: number };

// Arma el enlace del catálogo con el estado en la URL; omite los valores por defecto.
export function catalogHref(state: CatalogState, changes: Partial<CatalogState> = {}): string {
  const s = { ...state, ...changes };
  const params = new URLSearchParams();
  if (s.q) params.set("q", s.q);
  if (s.cat) params.set("cat", s.cat);
  if (s.orden) params.set("orden", s.orden);
  if (s.pagina > 1) params.set("pagina", String(s.pagina));
  return `/productos${params.size ? `?${params}` : ""}`;
}
