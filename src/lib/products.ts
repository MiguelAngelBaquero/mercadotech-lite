import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import type { CatalogSort } from "./catalog";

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

// SQL de cada orden del catálogo. Todos terminan en id para que el orden sea
// total: con precios repetidos, LIMIT/OFFSET no repite ni salta productos.
const ORDER_BY: Record<CatalogSort, string> = {
  "": "featured DESC, created_at DESC, id DESC",
  "precio-asc": "price_cents ASC, id ASC",
  "precio-desc": "price_cents DESC, id DESC",
};

type ProductFilters = { q?: string; category?: string };

// Filtros que comparten el listado y el conteo.
function filterSql(opts: ProductFilters): { where: string; args: string[] } {
  const clauses: string[] = [];
  const args: string[] = [];
  if (opts.category) {
    clauses.push("category = ?");
    args.push(opts.category);
  }
  if (opts.q) {
    clauses.push("(name LIKE ? OR brand LIKE ? OR description LIKE ?)");
    const like = `%${opts.q}%`;
    args.push(like, like, like);
  }
  return { where: clauses.length ? "WHERE " + clauses.join(" AND ") : "", args };
}

// Todas las lecturas llaman a connection(): así no se congelan en el build
// y el stock que ve el cliente siempre es el actual.

/** Sin limit devuelve todos los productos que pasan los filtros. */
export async function listProducts(
  opts: ProductFilters & { sort?: CatalogSort; limit?: number; offset?: number } = {},
): Promise<Product[]> {
  await connection();
  const { where, args } = filterSql(opts);
  let sql = `SELECT ${COLUMNS} FROM products ${where} ORDER BY ${ORDER_BY[opts.sort ?? ""]}`;
  const params: (string | number)[] = [...args];
  if (opts.limit !== undefined) {
    sql += " LIMIT ? OFFSET ?";
    params.push(opts.limit, opts.offset ?? 0);
  }
  return getDb().prepare(sql).all(...params).map((r) => plain<Product>(r));
}

export async function countProducts(opts: ProductFilters = {}): Promise<number> {
  await connection();
  const { where, args } = filterSql(opts);
  const { n } = getDb()
    .prepare(`SELECT COUNT(*) AS n FROM products ${where}`)
    .get(...args) as { n: number };
  return n;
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
