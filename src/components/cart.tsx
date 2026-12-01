"use client";

import { useCallback, useSyncExternalStore } from "react";

// Carrito del lado del navegador (localStorage). El servidor vuelve a validar
// precios y stock al confirmar la compra.

export type CartItem = {
  productId: number;
  slug: string;
  name: string;
  brand: string;
  category: string;
  priceCents: number;
  imageUrl: string | null;
  stock: number;
  quantity: number;
};

const KEY = "mt_cart_v1";
const EMPTY: CartItem[] = [];
let cache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed : [];
  } catch {
    cache = [];
  }
  return cache!;
}

function write(items: CartItem[]) {
  cache = items;
  localStorage.setItem(KEY, JSON.stringify(items));
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);

  const add = useCallback((item: Omit<CartItem, "quantity">, quantity = 1) => {
    const current = read();
    const existing = current.find((i) => i.productId === item.productId);
    const next = existing
      ? current.map((i) =>
          i.productId === item.productId
            ? { ...i, ...item, quantity: Math.min(i.quantity + quantity, item.stock) }
            : i,
        )
      : [...current, { ...item, quantity: Math.min(quantity, item.stock) }];
    write(next);
  }, []);

  const setQuantity = useCallback((productId: number, quantity: number) => {
    write(
      read()
        .map((i) =>
          i.productId === productId
            ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) }
            : i,
        ),
    );
  }, []);

  const remove = useCallback((productId: number) => {
    write(read().filter((i) => i.productId !== productId));
  }, []);

  const clear = useCallback(() => write([]), []);

  const count = items.reduce((n, i) => n + i.quantity, 0);
  const totalCents = items.reduce((n, i) => n + i.quantity * i.priceCents, 0);

  return { items, count, totalCents, add, setQuantity, remove, clear };
}
