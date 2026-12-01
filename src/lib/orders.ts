import "server-only";
import { connection } from "next/server";
import { getDb, transaction } from "./db";

export type CartLine = { productId: number; quantity: number };

export type Shipping = {
  name: string;
  phone: string;
  address: string;
  city: string;
};

export class OrderError extends Error {}

/**
 * Registra el pedido y descuenta el stock en una sola transacción.
 * Los precios se toman de la base, nunca del navegador.
 */
export function placeOrder(userId: number, lines: CartLine[], ship: Shipping): number {
  // Agrupa por producto por si llega el mismo id dos veces.
  const qty = new Map<number, number>();
  for (const l of lines) qty.set(l.productId, (qty.get(l.productId) ?? 0) + l.quantity);
  if (qty.size === 0) throw new OrderError("Tu carrito está vacío.");

  return transaction(() => {
    const getProduct = getDb().prepare(
      "SELECT id, name, price_cents, stock FROM products WHERE id = ?",
    );
    const decrement = getDb().prepare(
      "UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?",
    );

    const items: { id: number; name: string; price: number; quantity: number }[] = [];
    let total = 0;

    for (const [productId, quantity] of qty) {
      const p = getProduct.get(productId) as
        | { id: number; name: string; price_cents: number; stock: number }
        | undefined;
      if (!p) throw new OrderError("Uno de los productos ya no está disponible.");
      const res = decrement.run(quantity, productId, quantity);
      if (Number(res.changes) !== 1) {
        throw new OrderError(
          p.stock === 0
            ? `«${p.name}» se agotó.`
            : `Solo quedan ${p.stock} unidades de «${p.name}».`,
        );
      }
      items.push({ id: p.id, name: p.name, price: p.price_cents, quantity });
      total += p.price_cents * quantity;
    }

    const order = getDb()
      .prepare(
        `INSERT INTO orders (user_id, total_cents, ship_name, ship_phone, ship_address, ship_city)
         VALUES (?, ?, ?, ?, ?, ?) RETURNING id`,
      )
      .get(userId, total, ship.name, ship.phone, ship.address, ship.city) as { id: number };

    const insertItem = getDb().prepare(
      `INSERT INTO order_items (order_id, product_id, product_name, unit_price_cents, quantity)
       VALUES (?, ?, ?, ?, ?)`,
    );
    for (const it of items) insertItem.run(order.id, it.id, it.name, it.price, it.quantity);

    return order.id;
  });
}

export type OrderSummary = {
  id: number;
  total_cents: number;
  created_at: string;
  item_count: number;
};

export async function listOrdersForUser(userId: number): Promise<OrderSummary[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT o.id, o.total_cents, o.created_at, COALESCE(SUM(i.quantity), 0) AS item_count
       FROM orders o LEFT JOIN order_items i ON i.order_id = o.id
       WHERE o.user_id = ? GROUP BY o.id ORDER BY o.id DESC`,
    )
    .all(userId)
    .map((r) => ({ ...(r as OrderSummary) }));
}

export type OrderDetail = {
  id: number;
  total_cents: number;
  created_at: string;
  ship_name: string;
  ship_phone: string;
  ship_address: string;
  ship_city: string;
  items: {
    product_name: string;
    unit_price_cents: number;
    quantity: number;
    slug: string | null;
  }[];
};

/** Solo devuelve el pedido si pertenece a ese usuario. */
export async function getOrderForUser(
  orderId: number,
  userId: number,
): Promise<OrderDetail | null> {
  await connection();
  const order = getDb()
    .prepare(
      `SELECT id, total_cents, created_at, ship_name, ship_phone, ship_address, ship_city
       FROM orders WHERE id = ? AND user_id = ?`,
    )
    .get(orderId, userId) as Omit<OrderDetail, "items"> | undefined;
  if (!order) return null;
  const items = getDb()
    .prepare(
      `SELECT i.product_name, i.unit_price_cents, i.quantity, p.slug
       FROM order_items i LEFT JOIN products p ON p.id = i.product_id
       WHERE i.order_id = ? ORDER BY i.id`,
    )
    .all(orderId)
    .map((r) => ({ ...(r as OrderDetail["items"][number]) }));
  return { ...order, items };
}
