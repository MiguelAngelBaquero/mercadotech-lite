import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, listRelated } from "@/lib/products";
import { categoryLabel, formatPrice } from "@/lib/format";
import { ProductArt } from "@/components/product-art";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard, toCartItem } from "@/components/product-card";

export default function ProductPage({ params }: PageProps<"/productos/[slug]">) {
  return (
    <div className="container-page py-6 sm:py-10">
      <Suspense fallback={<DetailSkeleton />}>
        <ProductDetail params={params} />
      </Suspense>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="aspect-square animate-pulse rounded-3xl bg-slate-200" />
      <div className="space-y-4">
        <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-24 animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  );
}

async function ProductDetail({ params }: { params: PageProps<"/productos/[slug]">["params"] }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await listRelated(product, 4);

  return (
    <>
      <nav className="mb-5 text-sm text-slate-500">
        <Link href="/productos" className="hover:text-slate-900">Catálogo</Link>
        <span className="mx-2">/</span>
        <Link href={`/productos?cat=${product.category}`} className="hover:text-slate-900">
          {categoryLabel(product.category)}
        </Link>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="aspect-square overflow-hidden rounded-3xl shadow-xl shadow-slate-200">
          <ProductArt
            category={product.category}
            name={product.name}
            imageUrl={product.image_url}
            size="lg"
          />
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">{product.brand}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-4 text-3xl font-bold">{formatPrice(product.price_cents)}</p>

          <p className="mt-2 text-sm">
            {product.stock === 0 ? (
              <span className="font-medium text-rose-600">Sin stock por ahora</span>
            ) : product.stock <= 5 ? (
              <span className="font-medium text-amber-600">¡Solo quedan {product.stock} unidades!</span>
            ) : (
              <span className="font-medium text-emerald-600">En stock · {product.stock} disponibles</span>
            )}
          </p>

          <p className="mt-6 leading-relaxed text-slate-600">{product.description}</p>

          <div className="mt-8">
            <AddToCart item={toCartItem(product)} />
          </div>

          <ul className="mt-8 grid gap-2 text-sm text-slate-600">
            <li>🚚 Envío a todo el Perú</li>
            <li>🛡️ Garantía oficial de la marca</li>
            <li>↩️ Cambios dentro de los 7 días</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-xl font-bold">También te puede interesar</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
