// Utilidades compartidas entre servidor y cliente.

const soles = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
  minimumFractionDigits: 2,
});

/** 489900 -> "S/ 4,899.00" */
export function formatPrice(cents: number): string {
  return soles.format(cents / 100);
}

export const CATEGORIES = [
  { id: "laptops", label: "Laptops" },
  { id: "celulares", label: "Celulares" },
  { id: "audio", label: "Audio" },
  { id: "wearables", label: "Wearables" },
  { id: "tablets", label: "Tablets" },
  { id: "gaming", label: "Gaming" },
  { id: "monitores", label: "Monitores" },
  { id: "accesorios", label: "Accesorios" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export function categoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function formatDate(sqliteDate: string): string {
  // SQLite guarda "YYYY-MM-DD HH:MM:SS" en UTC.
  const d = new Date(sqliteDate.replace(" ", "T") + "Z");
  return d.toLocaleString("es-PE", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Lima",
  });
}
