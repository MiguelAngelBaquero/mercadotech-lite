"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart, type CartItem } from "./cart";

type Item = Omit<CartItem, "quantity">;

/** Botón compacto para las tarjetas del catálogo. */
export function QuickAdd({ item }: { item: Item }) {
  const { add, items } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = items.find((i) => i.productId === item.productId)?.quantity ?? 0;
  const soldOut = item.stock === 0 || inCart >= item.stock;

  return (
    <button
      type="button"
      disabled={soldOut}
      onClick={() => {
        add(item);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
      className="btn-primary w-full px-3 py-2.5"
    >
      {item.stock === 0 ? "Agotado" : added ? "¡Agregado!" : soldOut ? "Máximo en carrito" : "Agregar"}
    </button>
  );
}

/** Selector de cantidad + botón para la página de detalle. */
export function AddToCart({ item }: { item: Item }) {
  const { add, items } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const inCart = items.find((i) => i.productId === item.productId)?.quantity ?? 0;
  const available = Math.max(0, item.stock - inCart);

  if (item.stock === 0) {
    return (
      <button className="btn w-full bg-slate-200 text-slate-500" disabled>
        Agotado
      </button>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="flex items-center rounded-xl border border-slate-200 bg-white">
          <button
            type="button"
            aria-label="Quitar uno"
            className="h-12 w-12 text-xl text-slate-600 disabled:opacity-30"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="w-8 text-center font-semibold tabular-nums">{qty}</span>
          <button
            type="button"
            aria-label="Agregar uno"
            className="h-12 w-12 text-xl text-slate-600 disabled:opacity-30"
            disabled={qty >= available}
            onClick={() => setQty((q) => Math.min(available, q + 1))}
          >
            +
          </button>
        </div>
        <button
          type="button"
          className="btn-primary flex-1"
          disabled={available === 0}
          onClick={() => {
            add(item, qty);
            setQty(1);
            setAdded(true);
          }}
        >
          {available === 0 ? "Ya tienes todo el stock" : "Agregar al carrito"}
        </button>
      </div>
      {added && (
        <p className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span>Producto agregado ✓</span>
          <Link href="/carrito" className="font-semibold underline underline-offset-2">
            Ver carrito
          </Link>
        </p>
      )}
    </div>
  );
}
