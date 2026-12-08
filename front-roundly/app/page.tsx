import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { HeroSearch } from "@/components/hero-search";
import { CoachCard } from "@/components/coach-card";
import { EventCard } from "@/components/event-card";
import { buttonVariants } from "@/components/ui/button";
import { api } from "@/lib/api/client";

const steps = [
  { n: "1", t: "Busca", d: "Filtra por disciplina, zona y precio." },
  { n: "2", t: "Reserva", d: "Elige hueco o evento y paga online." },
  { n: "3", t: "Entrena", d: "Con coaches verificados por la comunidad." },
];

export default async function Home() {
  const [coaches, events] = await Promise.all([
    api.getHighlightsCoaches(),
    api.getUpcomingEvents(),
  ]);

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSearch />

        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold">Entrenadores destacados</h2>
            <Link href="/coaches" className={buttonVariants({ variant: "link" })}>
              Ver todos
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coaches.map((c) => <CoachCard key={c.id} coach={c} />)}
          </div>
        </section>

        <section className="bg-muted/50">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="mb-6 flex items-end justify-between">
              <h2 className="text-2xl font-bold">Próximos eventos</h2>
              <Link href="/events" className={buttonVariants({ variant: "link" })}>
                Ver todos
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {events.map((e) => <EventCard key={e.id} evento={e} />)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="mb-8 text-center text-2xl font-bold">Cómo funciona</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((p) => (
              <div key={p.n} className="text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  {p.n}
                </div>
                <p className="font-semibold">{p.t}</p>
                <p className="text-sm text-muted-foreground">{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 py-12 text-center">
            <h2 className="text-2xl font-bold">¿Eres entrenador?</h2>
            <p className="mt-2 opacity-90">Ofrece tus clases y eventos y llena tu agenda.</p>
            <Link
              href="/coaches/login"
              className={buttonVariants({ variant: "secondary", className: "mt-6" })}
            >
              Únete como coach
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © 2026 Roundly · Gran Canaria
      </footer>
    </>
  );
}
