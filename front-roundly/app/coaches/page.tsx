import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CoachCard } from "@/components/coach-card";
import { CoachFilters } from "@/components/coach-filters";
import { buttonVariants } from "@/components/ui/button";
import { api } from "@/lib/api/client";

export const metadata: Metadata = {
  title: "Entrenadores de lucha en Gran Canaria",
  description: "Encuentra entrenadores de BJJ, boxeo, muay thai, MMA y más en Gran Canaria.",
};

type Props = {
  searchParams: Promise<{ discipline?: string; area?: string; order?: string }>;
};

export default function CoachesPage({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Entrenadores</h1>
      <Suspense fallback={<p className="mt-6 text-muted-foreground">Cargando entrenadores…</p>}>
        <CoachesResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function CoachesResults({ searchParams }: Props) {
  const { discipline, area, order: orderParam } = await searchParams;
  const order = orderParam === "price" ? "price" : "rating";

  const coaches = await api.getCoaches({ discipline, area, order });

  return (
    <>
      <p className="mt-1 text-muted-foreground">
        {coaches.length} {coaches.length === 1 ? "resultado" : "resultados"}
      </p>

      <div className="mt-6">
        <CoachFilters discipline={discipline} area={area} order={order} />
      </div>

      {coaches.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coaches.map((c) => <CoachCard key={c.id} coach={c} />)}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <p className="font-medium">No hay entrenadores con esos filtros.</p>
          <Link href="/coaches" className={buttonVariants({ variant: "outline", className: "mt-4" })}>
            Quitar filtros
          </Link>
        </div>
      )}
    </>
  );
}
