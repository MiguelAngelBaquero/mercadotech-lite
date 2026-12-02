import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import type { SortId } from "./catalog";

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

type ProductFilter = { q?: string; category?: string };

function whereClause(opts: ProductFilter): { sql: string; args: string[] } {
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
  return { sql: where.length ? "WHERE " + where.join(" AND ") : "", args };
}

// Solo valores de esta tabla llegan al SQL; `id` desempata para que la
// paginación sea estable entre páginas.
const ORDER_BY: Record<SortId, string> = {
  "": "featured DESC, created_at DESC, id DESC",
  "precio-asc": "price_cents ASC, id ASC",
  "precio-desc": "price_cents DESC, id DESC",
};

export async function listProducts(
  opts: ProductFilter & { sort?: SortId; limit?: number; offset?: number } = {},
): Promise<Product[]> {
  await connection();
  const where = whereClause(opts);
  const args: (string | number)[] = [...where.args];
  let sql = `SELECT ${COLUMNS} FROM products ${where.sql} ORDER BY ${ORDER_BY[opts.sort ?? ""]}`;
  if (opts.limit !== undefined) {
    sql += " LIMIT ? OFFSET ?";
    args.push(opts.limit, opts.offset ?? 0);
  }
  return getDb().prepare(sql).all(...args).map((r) => plain<Product>(r));
}

export async function countProducts(opts: ProductFilter = {}): Promise<number> {
  await connection();
  const where = whereClause(opts);
  const row = getDb()
    .prepare(`SELECT COUNT(*) AS n FROM products ${where.sql}`)
    .get(...where.args) as { n: number };
  return Number(row.n);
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

/**
 * Borra un producto. Si ya aparece en algún pedido no se borra: el historial
 * de pedidos lo referencia (order_items.product_id) y debe seguir intacto.
 */
export function deleteProduct(id: number): "borrado" | "no-existe" | "tiene-pedidos" {
  const db = getDb();
  if (db.prepare("SELECT 1 FROM order_items WHERE product_id = ? LIMIT 1").get(id)) {
    return "tiene-pedidos";
  }
  const { changes } = db.prepare("DELETE FROM products WHERE id = ?").run(id);
  return Number(changes) > 0 ? "borrado" : "no-existe";
}
