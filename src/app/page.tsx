import Link from "next/link";
import { Suspense } from "react";
import { listFeatured } from "@/lib/products";
import { CATEGORIES } from "@/lib/format";
import { ProductCard, ProductGridSkeleton } from "@/components/product-card";
import { ProductArt } from "@/components/product-art";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-600/40 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/30 blur-3xl" />
        <div className="container-page relative grid items-center gap-10 py-14 sm:py-20 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Envíos a todo el Perú
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              La tecnología que quieres,{" "}
              <span className="bg-gradient-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
                al precio justo.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base text-slate-300 sm:text-lg">
              Laptops, celulares, audio y gaming de las mejores marcas. Compra en minutos desde tu celular.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/productos" className="btn-primary">
                Ver catálogo →
              </Link>
              <Link href="/productos?cat=gaming" className="btn border border-white/20 text-white hover:bg-white/10">
                Zona gamer
              </Link>
            </div>
          </div>
          <div className="hidden grid-cols-2 gap-4 md:grid">
            {["laptops", "celulares", "audio", "gaming"].map((c, i) => (
              <div
                key={c}
                className={`aspect-square overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ${i % 2 ? "translate-y-8" : ""}`}
              >
                <ProductArt category={c} name="" size="lg" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="container-page mt-10">
        <h2 className="text-lg font-bold">Explora por categoría</h2>
        <div className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-8">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/productos?cat=${c.id}`}
              className="card flex w-24 shrink-0 flex-col items-center gap-2 p-3 text-center text-sm font-medium transition hover:border-brand-500 hover:text-brand-700 sm:w-auto"
            >
              <span className="h-12 w-12 overflow-hidden rounded-xl">
                <ProductArt category={c.id} name="" size="sm" />
              </span>
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="container-page mt-12">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Destacados</h2>
            <p className="text-sm text-slate-500">Lo más buscado de la semana</p>
          </div>
          <Link href="/productos" className="text-sm font-semibold text-brand-600 hover:underline">
            Ver todo →
          </Link>
        </div>
        <Suspense fallback={<ProductGridSkeleton count={4} />}>
          <Featured />
        </Suspense>
      </section>

      {/* Beneficios */}
      <section className="container-page mt-14 grid gap-3 sm:grid-cols-3">
        {[
          ["🚚", "Envío a todo el Perú", "Recibe tu pedido en Lima y provincias."],
          ["🛡️", "Garantía oficial", "Productos nuevos y con garantía de marca."],
          ["💬", "Atención cercana", "Te ayudamos a elegir lo que necesitas."],
        ].map(([icon, title, text]) => (
          <div key={title} className="card flex items-start gap-4 p-5">
            <span className="text-2xl" aria-hidden>{icon}</span>
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-slate-500">{text}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

async function Featured() {
  const products = await listFeatured(4);
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
