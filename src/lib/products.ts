import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import type { CatalogSortId } from "./constants/catalog";

export type Product = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  price_cents: number;
  stock: number;
  image_url: string | null;
  featured: number;
};

const COLUMNS =
  "id, slug, name, brand, category, description, price_cents, stock, image_url, featured";

// node:sqlite devuelve objetos con prototipo nulo; los copiamos a objetos
// planos para poder pasarlos sin problemas a componentes de cliente.
function plain<T>(row: unknown): T {
  return { ...(row as object) } as T;
}

// Todas las lecturas llaman a connection(): así no se congelan en el build
// y el stock que ve el cliente siempre es el actual.

type ProductFilter = {
  q?: string;
  category?: string;
};

// Búsqueda y categoría: lo comparten el catálogo y el admin.
function filterSql(opts: ProductFilter): { where: string; args: string[] } {
  const where: string[] = [];
  const args: string[] = [];
  if (opts.category) {
    where.push("category = ?");
    args.push(opts.category);
  }
  if (opts.q) {
    where.push("(name LIKE ? OR brand LIKE ? OR description LIKE ?)");
    const like = `%${opts.q}%`;
    args.push(like, like, like);
  }
  return { where: where.length ? "WHERE " + where.join(" AND ") : "", args };
}

export async function listProducts(opts: ProductFilter = {}): Promise<Product[]> {
  await connection();
  const { where, args } = filterSql(opts);
  const sql = `SELECT ${COLUMNS} FROM products ${where} ORDER BY featured DESC, created_at DESC, id DESC`;
  return getDb().prepare(sql).all(...args).map((r) => plain<Product>(r));
}

// ORDER BY fijo por opción: lo que llega de la URL nunca se pega en el SQL.
// El id al final desempata productos con el mismo precio; sin ese desempate,
// LIMIT/OFFSET puede repetir o saltar productos entre páginas.
const CATALOG_ORDER: Record<CatalogSortId, string> = {
  destacados: "featured DESC, created_at DESC, id DESC",
  "precio-asc": "price_cents ASC, id ASC",
  "precio-desc": "price_cents DESC, id DESC",
};

type CatalogPage = {
  products: Product[];
  total: number;
  page: number; // ya ajustada al rango: entre 1 y totalPages
  totalPages: number;
};

export async function listCatalogPage(
  opts: ProductFilter & { sort: CatalogSortId; page: number; perPage: number },
): Promise<CatalogPage> {
  await connection();
  const db = getDb();
  const { where, args } = filterSql(opts);
  const { n } = db.prepare(`SELECT COUNT(*) AS n FROM products ${where}`).get(...args) as { n: number };
  const totalPages = Math.max(1, Math.ceil(n / opts.perPage));
  const page = Math.min(Math.max(1, opts.page), totalPages);
  const rows = db
    .prepare(
      `SELECT ${COLUMNS} FROM products ${where} ORDER BY ${CATALOG_ORDER[opts.sort]} LIMIT ? OFFSET ?`,
    )
    .all(...args, opts.perPage, (page - 1) * opts.perPage);
  return {
    products: rows.map((r) => plain<Product>(r)),
    total: n,
    page,
    totalPages,
  };
}

export async function listFeatured(limit = 4): Promise<Product[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT ${COLUMNS} FROM products WHERE featured = 1 ORDER BY id LIMIT ?`,
    )
    .all(limit)
    .map((r) => plain<Product>(r));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await connection();
  const row = getDb().prepare(`SELECT ${COLUMNS} FROM products WHERE slug = ?`).get(slug);
  return row ? plain<Product>(row) : null;
}

export async function listRelated(product: Product, limit = 4): Promise<Product[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT ${COLUMNS} FROM products WHERE category = ? AND id != ? ORDER BY RANDOM() LIMIT ?`,
    )
    .all(product.category, product.id, limit)
    .map((r) => plain<Product>(r));
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function createProduct(input: {
  name: string;
  brand: string;
  category: string;
  description: string;
  priceCents: number;
  stock: number;
  imageUrl: string | null;
  featured: boolean;
}): Product {
  const base = slugify(`${input.brand} ${input.name}`) || "producto";
  let slug = base;
  for (let i = 2; getDb().prepare("SELECT 1 FROM products WHERE slug = ?").get(slug); i++) {
    slug = `${base}-${i}`;
  }
  const row = getDb()
    .prepare(
      `INSERT INTO products (slug, name, brand, category, description, price_cents, stock, image_url, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING ${COLUMNS}`,
    )
    .get(
      slug,
      input.name,
      input.brand,
      input.category,
      input.description,
      input.priceCents,
      input.stock,
      input.imageUrl,
      input.featured ? 1 : 0,
    );
  return plain<Product>(row);
}
