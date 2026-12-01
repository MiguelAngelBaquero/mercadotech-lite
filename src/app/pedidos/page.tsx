import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { listOrdersForUser } from "@/lib/orders";
import { formatDate, formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Mis pedidos" };

export default function OrdersPage() {
  return (
    <div className="container-page max-w-3xl py-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Mis pedidos</h1>
      <Suspense fallback={<div className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-200" />}>
        <Orders />
      </Suspense>
    </div>
  );
}

async function Orders() {
  const user = await getCurrentUser();
  if (!user) redirect("/ingresar?next=/pedidos");
  const orders = await listOrdersForUser(user.id);

  if (orders.length === 0) {
    return (
      <div className="card mt-6 p-10 text-center">
        <p className="font-semibold">Aún no tienes pedidos.</p>
        <Link href="/productos" className="btn-primary mt-5">
          Empezar a comprar
        </Link>
      </div>
    );
  }

  return (
    <ul className="mt-6 space-y-3">
      {orders.map((o) => (
        <li key={o.id}>
          <Link
            href={`/pedidos/${o.id}`}
            className="card flex items-center justify-between gap-4 p-4 transition hover:border-brand-500"
          >
            <div>
              <p className="font-semibold">Pedido #{o.id}</p>
              <p className="text-sm text-slate-500">
                {formatDate(o.created_at)} · {o.item_count} {o.item_count === 1 ? "producto" : "productos"}
              </p>
            </div>
            <p className="font-bold">{formatPrice(o.total_cents)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
