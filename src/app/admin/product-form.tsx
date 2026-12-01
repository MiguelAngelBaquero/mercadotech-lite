"use client";

import { useActionState, useEffect, useRef } from "react";
import { createProductAction, type FormState } from "@/app/actions";
import { CATEGORIES } from "@/lib/format";

export function ProductForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(createProductAction, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="card h-fit space-y-4 p-5">
      <h2 className="font-bold">Nuevo producto</h2>

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label htmlFor="name" className="label">Nombre</label>
          <input id="name" name="name" className="input" placeholder="Ej. Galaxy A55 128 GB" required />
        </div>
        <div>
          <label htmlFor="brand" className="label">Marca</label>
          <input id="brand" name="brand" className="input" placeholder="Samsung" required />
        </div>
        <div>
          <label htmlFor="category" className="label">Categoría</label>
          <select id="category" name="category" className="input" required defaultValue="">
            <option value="" disabled>Elegir…</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="price" className="label">Precio (S/)</label>
          <input id="price" name="price" className="input" inputMode="decimal" placeholder="1299.00" required />
        </div>
        <div>
          <label htmlFor="stock" className="label">Stock</label>
          <input id="stock" name="stock" type="number" min={0} step={1} className="input" placeholder="10" required />
        </div>
        <div className="col-span-2">
          <label htmlFor="description" className="label">Descripción</label>
          <textarea id="description" name="description" rows={4} className="input" required />
        </div>
        <div className="col-span-2">
          <label htmlFor="image_url" className="label">
            URL de imagen <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <input id="image_url" name="image_url" className="input" placeholder="https://…" />
          <p className="mt-1 text-xs text-slate-500">Si la dejas vacía se usa una ilustración según la categoría.</p>
        </div>
        <label className="col-span-2 flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" name="featured" className="h-4 w-4 accent-brand-600" />
          Mostrar en destacados de la portada
        </label>
      </div>

      {state?.error && (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{state.error}</p>
      )}
      {state?.ok && state.message && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{state.message}</p>
      )}

      <button className="btn-primary w-full" disabled={pending}>
        {pending ? "Publicando…" : "Publicar producto"}
      </button>
    </form>
  );
}
