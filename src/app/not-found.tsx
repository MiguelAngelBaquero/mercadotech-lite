import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 text-2xl font-bold">No encontramos esta página</h1>
      <p className="mt-2 text-slate-500">Puede que el producto ya no exista.</p>
      <Link href="/productos" className="btn-primary mt-8">Ir al catálogo</Link>
    </div>
  );
}
