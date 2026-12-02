// Valores ajustables del catálogo. Cambiarlos aquí, no en las páginas.

/** Productos por página en /productos. */
export const PAGE_SIZE = 6;

/** Opciones de orden válidas en la URL (?orden=). */
export const SORT_OPTIONS = [
  { id: "destacados", label: "Destacados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
] as const;

export type CatalogSortId = (typeof SORT_OPTIONS)[number]["id"];

export const DEFAULT_SORT: CatalogSortId = "destacados";
