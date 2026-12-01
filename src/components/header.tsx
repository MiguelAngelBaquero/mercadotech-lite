import Link from "next/link";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/actions";
import { CartButton } from "./cart-button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-lg">
      <div className="container-page flex h-16 items-center gap-3">
        <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-white">
            M
          </span>
          <span className="text-lg">
            Mercado<span className="text-brand-600">Tech</span>
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 text-sm font-medium text-slate-600 md:flex">
          <Link href="/productos" className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-slate-900">
            Catálogo
          </Link>
          <Link href="/pedidos" className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-slate-900">
            Mis pedidos
          </Link>
          <Link href="/admin" className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-slate-900">
            Cargar productos
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Suspense fallback={<div className="h-9 w-20 animate-pulse rounded-lg bg-slate-100" />}>
            <UserMenu />
          </Suspense>
          <CartButton />
        </div>
      </div>

      {/* Navegación en celular */}
      <nav className="container-page flex gap-1 overflow-x-auto pb-2 text-sm font-medium text-slate-600 md:hidden">
        <Link href="/productos" className="shrink-0 rounded-full bg-slate-100 px-3.5 py-1.5">
          Catálogo
        </Link>
        <Link href="/pedidos" className="shrink-0 rounded-full bg-slate-100 px-3.5 py-1.5">
          Mis pedidos
        </Link>
        <Link href="/admin" className="shrink-0 rounded-full bg-slate-100 px-3.5 py-1.5">
          Cargar productos
        </Link>
      </nav>
    </header>
  );
}

async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Link href="/ingresar" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
        Ingresar
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-1">
      <span className="hidden max-w-36 truncate px-2 text-sm text-slate-600 sm:inline">
        Hola, <strong className="text-slate-900">{user.name.split(" ")[0]}</strong>
      </span>
      <form action={logoutAction}>
        <button className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          Salir
        </button>
      </form>
    </div>
  );
}
