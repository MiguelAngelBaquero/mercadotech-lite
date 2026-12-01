import { Suspense } from "react";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { CartView } from "./cart-view";

export const metadata: Metadata = { title: "Carrito" };

export default function CartPage() {
  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Tu carrito</h1>
      <Suspense fallback={<div className="mt-6 h-64 animate-pulse rounded-2xl bg-slate-200" />}>
        <CartWithUser />
      </Suspense>
    </div>
  );
}

async function CartWithUser() {
  const user = await getCurrentUser();
  return <CartView user={user ? { name: user.name } : null} />;
}
