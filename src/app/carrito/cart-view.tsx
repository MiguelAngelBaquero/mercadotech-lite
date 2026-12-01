"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart";
import { ProductArt } from "@/components/product-art";
import { formatPrice } from "@/lib/format";
import { checkoutAction, type FormState } from "@/app/actions";

export function CartView({ user }: { user: { name: string } | null }) {
  const { items, totalCents, setQuantity, remove, clear } = useCart();
  const router = useRouter();
  const [state, formAction, pending] = useActionState<FormState, FormData>(checkoutAction, null);

  useEffect(() => {
    if (state?.ok && state.orderId) {
      clear();
      router.push(`/pedidos/${state.orderId}?nuevo=1`);
    }
  }, [state, clear, router]);

  if (items.length === 0) {
    return (
      <div className="card mt-6 flex flex-col items-center p-12 text-center">
        <span className="text-5xl" aria-hidden>🛒</span>
        <p className="mt-4 text-lg font-semibold">Tu carrito está vacío</p>
        <p className="mt-1 text-sm text-slate-500">Descubre lo último en tecnología.</p>
        <Link href="/productos" className="btn-primary mt-6">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  const cartPayload = JSON.stringify(items.map((i) => ({ productId: i.productId, quantity: i.quantity })));

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.productId} className="card flex gap-4 p-3 sm:p-4">
            <Link
              href={`/productos/${item.slug}`}
              className="h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28"
            >
              <ProductArt category={item.category} name={item.name} imageUrl={item.imageUrl} size="sm" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="text-xs font-medium uppercase text-slate-500">{item.brand}</p>
              <Link href={`/productos/${item.slug}`} className="truncate font-semibold hover:text-brand-600">
                {item.name}
              </Link>
              <p className="text-sm text-slate-500">{formatPrice(item.priceCents)} c/u</p>
              <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                <div className="flex items-center rounded-lg border border-slate-200">
                  <button
                    type="button"
                    aria-label="Quitar uno"
                    className="h-9 w-9 text-lg disabled:opacity-30"
                    disabled={item.quantity <= 1}
                    onClick={() => setQuantity(item.productId, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-semibold tabular-nums">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Agregar uno"
                    className="h-9 w-9 text-lg disabled:opacity-30"
                    disabled={item.quantity >= item.stock}
                    onClick={() => setQuantity(item.productId, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <p className="font-bold">{formatPrice(item.priceCents * item.quantity)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => remove(item.productId)}
              aria-label={`Quitar ${item.name}`}
              className="self-start rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <aside className="card h-fit p-5 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold">Resumen</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Subtotal</dt>
            <dd>{formatPrice(totalCents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Envío</dt>
            <dd className="text-emerald-600">Gratis</dd>
          </div>
          <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold">
            <dt>Total</dt>
            <dd>{formatPrice(totalCents)}</dd>
          </div>
        </dl>

        {user ? (
          <form action={formAction} className="mt-6 space-y-3">
            <input type="hidden" name="cart" value={cartPayload} />
            <h3 className="text-sm font-semibold text-slate-700">Datos de entrega</h3>
            <input name="ship_name" className="input" placeholder="Nombre de quien recibe" defaultValue={user.name} required />
            <input name="ship_phone" className="input" placeholder="Teléfono" inputMode="tel" required />
            <input name="ship_address" className="input" placeholder="Dirección" required />
            <input name="ship_city" className="input" placeholder="Ciudad / distrito" required />
            {state?.error && (
              <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {state.error}
              </p>
            )}
            <button className="btn-primary w-full py-3.5 text-base" disabled={pending}>
              {pending ? "Procesando…" : `Confirmar pedido · ${formatPrice(totalCents)}`}
            </button>
            <p className="text-center text-xs text-slate-500">
              No se realiza ningún cobro: tu pedido queda registrado.
            </p>
          </form>
        ) : (
          <div className="mt-6 space-y-3">
            <p className="text-sm text-slate-600">Inicia sesión para terminar tu compra. Tu carrito se mantiene.</p>
            <Link href="/ingresar?next=/carrito" className="btn-primary w-full">
              Ingresar
            </Link>
            <Link href="/registro?next=/carrito" className="btn-ghost w-full">
              Crear cuenta
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
