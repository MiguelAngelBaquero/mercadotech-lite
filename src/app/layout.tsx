import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: { default: "MercadoTech — Tecnología al mejor precio", template: "%s · MercadoTech" },
  description: "Laptops, celulares, audio y más. Precios en soles y envío a todo el Perú.",
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PE" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="mt-16 border-t border-slate-200 bg-white">
          <div className="container-page flex flex-col gap-2 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 MercadoTech · Precios en soles (PEN).</p>
            <div className="flex gap-4">
              <Link href="/productos" className="hover:text-slate-900">Catálogo</Link>
              <Link href="/pedidos" className="hover:text-slate-900">Mis pedidos</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
