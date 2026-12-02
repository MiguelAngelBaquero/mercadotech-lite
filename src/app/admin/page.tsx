import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { listProducts } from "@/lib/products";
import { categoryLabel, formatPrice } from "@/lib/format";
import { ProductForm } from "./product-form";
import { DeleteProductButton } from "./delete-product-button";

export const metadata: Metadata = { title: "Cargar productos" };

export default function AdminPage() {
  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Cargar productos</h1>
      <p className="mt-1 text-sm text-slate-500">Lo que publiques aquí aparece de inmediato en el catálogo.</p>
      <Suspense fallback={<div className="mt-6 h-96 animate-pulse rounded-2xl bg-slate-200" />}>
        <Admin />
      </Suspense>
    </div>
  );
}

async function Admin() {
  const user = await getCurrentUser();
  if (!user) redirect("/ingresar?next=/admin");
  if (!isAdmin(user)) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
        Esta sección es solo para administradores.
      </p>
    );
  }
  const products = await listProducts();

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
      <ProductForm />

      <section className="card overflow-hidden">
        <h2 className="border-b border-slate-100 p-5 font-bold">
          Inventario <span className="font-normal text-slate-500">({products.length})</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Producto</th>
                <th className="px-5 py-3 font-medium">Categoría</th>
                <th className="px-5 py-3 text-right font-medium">Precio</th>
                <th className="px-5 py-3 text-right font-medium">Stock</th>
                <th className="px-5 py-3 font-medium"><span className="sr-only">Acciones</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-3">
                    <Link href={`/productos/${p.slug}`} className="font-medium hover:text-brand-600">
                      {p.name}
                    </Link>
                    <p className="text-xs text-slate-500">{p.brand}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">{categoryLabel(p.category)}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-right">{formatPrice(p.price_cents)}</td>
                  <td
                    className={`px-5 py-3 text-right font-semibold tabular-nums ${
                      p.stock === 0 ? "text-rose-600" : p.stock <= 5 ? "text-amber-600" : ""
                    }`}
                  >
                    {p.stock}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <DeleteProductButton id={p.id} name={p.name} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
