"use client";

import { useActionState } from "react";
import { deleteProductAction, type FormState } from "@/app/actions";

export function DeleteProductButton({ id, name }: { id: number; name: string }) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(deleteProductAction, null);

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (!confirm(`¿Borrar «${name}» del catálogo? Esto no se puede deshacer.`)) e.preventDefault();
      }}
      className="flex flex-col items-end gap-1"
    >
      <input type="hidden" name="id" value={id} />
      <button
        className="rounded-lg px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
        disabled={pending}
        aria-label={`Borrar ${name}`}
      >
        {pending ? "Borrando…" : "Borrar"}
      </button>
      {state?.error && (
        <p role="alert" className="max-w-48 text-right text-xs text-rose-700">{state.error}</p>
      )}
    </form>
  );
}
