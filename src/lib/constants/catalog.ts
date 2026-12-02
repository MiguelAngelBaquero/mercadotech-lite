// Valores ajustables del catálogo. Cambiarlos aquí cambia la página entera.

/** Productos por página en /productos. */
export const CATALOG_PAGE_SIZE = 6;

/**
 * Orden del catálogo. El `id` es lo que viaja en la URL (?orden=...).
 * "destacados" es el orden por defecto y no aparece en la URL.
 */
export const CATALOG_SORTS = [
  { id: "destacados", label: "Destacados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
] as const;

export type CatalogSortId = (typeof CATALOG_SORTS)[number]["id"];

export const DEFAULT_CATALOG_SORT: CatalogSortId = "destacados";
