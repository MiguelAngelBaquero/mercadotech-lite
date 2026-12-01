import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function RegisterPage({ searchParams }: PageProps<"/registro">) {
  return (
    <Suspense fallback={<div className="mx-auto my-16 h-96 max-w-md animate-pulse rounded-2xl bg-slate-200" />}>
      <Form searchParams={searchParams} />
    </Suspense>
  );
}

async function Form({ searchParams }: { searchParams: PageProps<"/registro">["searchParams"] }) {
  const { next } = await searchParams;
  return <AuthForm mode="register" next={typeof next === "string" ? next : "/"} />;
}
