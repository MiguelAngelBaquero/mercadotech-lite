import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";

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

type ProductFilters = { q?: string; category?: string };

function buildWhere(opts: ProductFilters): { sql: string; args: string[] } {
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

const ORDER = "ORDER BY featured DESC, created_at DESC, id DESC";

export type ProductSort = "relevancia" | "precio-asc" | "precio-desc";

// El id final desempata productos con el mismo precio para que la
// paginación sea estable (ningún producto se repite ni se salta).
const SORT_SQL: Record<ProductSort, string> = {
  relevancia: ORDER,
  "precio-asc": "ORDER BY price_cents ASC, id ASC",
  "precio-desc": "ORDER BY price_cents DESC, id DESC",
};

export async function listProducts(opts: ProductFilters = {}): Promise<Product[]> {
  await connection();
  const { sql, args } = buildWhere(opts);
  return getDb()
    .prepare(`SELECT ${COLUMNS} FROM products ${sql} ${ORDER}`)
    .all(...args)
    .map((r) => plain<Product>(r));
}

// Devuelve solo una página de resultados. Si la página pedida no existe
// (p. ej. tras borrar productos), se ajusta a la última disponible.
export async function listProductsPage(
  opts: ProductFilters & { page: number; perPage: number; sort?: ProductSort },
): Promise<{ products: Product[]; total: number; page: number; pageCount: number }> {
  await connection();
  const { sql, args } = buildWhere(opts);
  const db = getDb();
  const { n } = db.prepare(`SELECT COUNT(*) AS n FROM products ${sql}`).get(...args) as { n: number };
  const total = Number(n);
  const pageCount = Math.max(1, Math.ceil(total / opts.perPage));
  const page = Math.min(Math.max(1, opts.page), pageCount);
  const products = db
    .prepare(`SELECT ${COLUMNS} FROM products ${sql} ${SORT_SQL[opts.sort ?? "relevancia"]} LIMIT ? OFFSET ?`)
    .all(...args, opts.perPage, (page - 1) * opts.perPage)
    .map((r) => plain<Product>(r));
  return { products, total, page, pageCount };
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
