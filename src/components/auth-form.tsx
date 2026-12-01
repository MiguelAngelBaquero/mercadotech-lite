"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, registerAction, type FormState } from "@/app/actions";

export function AuthForm({ mode, next }: { mode: "login" | "register"; next: string }) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    mode === "login" ? loginAction : registerAction,
    null,
  );
  const isLogin = mode === "login";
  const qs = next !== "/" ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 sm:py-16">
      <div className="card p-6 shadow-xl shadow-slate-200/60 sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight">
          {isLogin ? "Bienvenido de vuelta" : "Crea tu cuenta"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {isLogin ? "Ingresa para ver tus pedidos y comprar." : "Es gratis y toma menos de un minuto."}
        </p>

        <form action={formAction} className="mt-6 space-y-4">
          <input type="hidden" name="next" value={next} />
          {!isLogin && (
            <div>
              <label htmlFor="name" className="label">Nombre</label>
              <input id="name" name="name" className="input" autoComplete="name" required />
            </div>
          )}
          <div>
            <label htmlFor="email" className="label">Correo</label>
            <input id="email" name="email" type="email" className="input" autoComplete="email" required />
          </div>
          <div>
            <label htmlFor="password" className="label">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              className="input"
              autoComplete={isLogin ? "current-password" : "new-password"}
              minLength={isLogin ? undefined : 8}
              required
            />
            {!isLogin && <p className="mt-1 text-xs text-slate-500">Mínimo 8 caracteres.</p>}
          </div>
          {state?.error && (
            <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {state.error}
            </p>
          )}
          <button className="btn-primary w-full py-3.5" disabled={pending}>
            {pending ? "Un momento…" : isLogin ? "Ingresar" : "Crear cuenta"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          {isLogin ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
          <Link
            href={`${isLogin ? "/registro" : "/ingresar"}${qs}`}
            className="font-semibold text-brand-600 hover:underline"
          >
            {isLogin ? "Regístrate" : "Ingresa"}
          </Link>
        </p>
      </div>
    </div>
  );
}
