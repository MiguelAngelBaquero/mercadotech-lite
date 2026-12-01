import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getOrderForUser } from "@/lib/orders";
import { formatDate, formatPrice } from "@/lib/format";

export default function OrderPage(props: PageProps<"/pedidos/[id]">) {
  return (
    <div className="container-page max-w-3xl py-8">
      <Suspense fallback={<div className="h-80 animate-pulse rounded-2xl bg-slate-200" />}>
        <Order {...props} />
      </Suspense>
    </div>
  );
}

async function Order({ params, searchParams }: PageProps<"/pedidos/[id]">) {
  const { id } = await params;
  const { nuevo } = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect(`/ingresar?next=/pedidos/${encodeURIComponent(id)}`);

  const orderId = Number(id);
  const order = Number.isInteger(orderId) ? await getOrderForUser(orderId, user.id) : null;
  if (!order) notFound();

  return (
    <>
      {nuevo && (
        <div className="mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 p-6 text-white shadow-lg shadow-emerald-500/20">
          <p className="text-3xl" aria-hidden>🎉</p>
          <h1 className="mt-2 text-2xl font-extrabold">¡Gracias por tu compra!</h1>
          <p className="mt-1 text-emerald-50">Registramos tu pedido #{order.id}. Te contactaremos para coordinar la entrega.</p>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-xl font-bold">Pedido #{order.id}</h2>
            <p className="text-sm text-slate-500">{formatDate(order.created_at)}</p>
          </div>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            Registrado
          </span>
        </div>

        <ul className="divide-y divide-slate-100">
          {order.items.map((it, i) => (
            <li key={i} className="flex items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                {it.slug ? (
                  <Link href={`/productos/${it.slug}`} className="font-medium hover:text-brand-600">
                    {it.product_name}
                  </Link>
                ) : (
                  <span className="font-medium">{it.product_name}</span>
                )}
                <p className="text-sm text-slate-500">
                  {it.quantity} × {formatPrice(it.unit_price_cents)}
                </p>
              </div>
              <p className="font-semibold">{formatPrice(it.quantity * it.unit_price_cents)}</p>
            </li>
          ))}
        </ul>

        <div className="flex justify-between bg-slate-50 p-5 text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(order.total_cents)}</span>
        </div>
      </div>

      <div className="card mt-4 p-5 text-sm">
        <h3 className="font-semibold">Entrega</h3>
        <p className="mt-2 text-slate-600">
          {order.ship_name} · {order.ship_phone}
          <br />
          {order.ship_address}, {order.ship_city}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/productos" className="btn-primary">Seguir comprando</Link>
        <Link href="/pedidos" className="btn-ghost">Ver mis pedidos</Link>
      </div>
    </>
  );
}
