import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { PAGE_SIZE, type CatalogSortId } from "./constants/catalog";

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

export async function listProducts(opts: {
  q?: string;
  category?: string;
} = {}): Promise<Product[]> {
  await connection();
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
  const sql = `SELECT ${COLUMNS} FROM products ${
    where.length ? "WHERE " + where.join(" AND ") : ""
  } ORDER BY featured DESC, created_at DESC, id DESC`;
  return getDb().prepare(sql).all(...args).map((r) => plain<Product>(r));
}

const ORDER_BY: Record<CatalogSortId, string> = {
  destacados: "featured DESC, created_at DESC, id DESC",
  "precio-asc": "price_cents ASC, id ASC",
  "precio-desc": "price_cents DESC, id DESC",
};

/** Catálogo paginado: devuelve la página pedida y el total de coincidencias. */
export async function listCatalog(opts: {
  q: string;
  category: string;
  sort: CatalogSortId;
  page: number;
}): Promise<{ products: Product[]; total: number; page: number; totalPages: number }> {
  await connection();
  const where: string[] = [];
  const args: (string | number)[] = [];
  if (opts.category) {
    where.push("category = ?");
    args.push(opts.category);
  }
  if (opts.q) {
    where.push("(name LIKE ? OR brand LIKE ? OR description LIKE ?)");
    const like = `%${opts.q}%`;
    args.push(like, like, like);
  }
  const whereSql = where.length ? "WHERE " + where.join(" AND ") : "";
  const db = getDb();
  const total = Number(
    (db.prepare(`SELECT COUNT(*) AS n FROM products ${whereSql}`).get(...args) as { n: number }).n,
  );
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, opts.page), totalPages);
  const offset = (page - 1) * PAGE_SIZE;
  const rows = db
    .prepare(
      `SELECT ${COLUMNS} FROM products ${whereSql} ORDER BY ${ORDER_BY[opts.sort]} LIMIT ? OFFSET ?`,
    )
    .all(...args, PAGE_SIZE, offset);
  return { products: rows.map((r) => plain<Product>(r)), total, page, totalPages };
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
