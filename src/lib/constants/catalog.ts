// Valores ajustables del catálogo (/productos).

/** Productos por página. */
export const CATALOG_PAGE_SIZE = 6;

/** Largo máximo del texto de búsqueda que se acepta de la URL. */
export const SEARCH_MAX_LENGTH = 80;

/** Órdenes disponibles. El primero es el de por defecto y no se escribe en la URL. */
export const CATALOG_SORTS = [
  { id: "", label: "Destacados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
] as const;

export type CatalogSort = (typeof CATALOG_SORTS)[number]["id"];
