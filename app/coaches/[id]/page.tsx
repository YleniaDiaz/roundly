import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoachAvatar } from "@/components/coach-avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api } from "@/lib/api/client";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Perfil de entrenador",
};

const dayFormat = new Intl.DateTimeFormat("es-ES", {
  weekday: "short", day: "numeric", month: "short",
});

export default function CoachPage({ params }: Props) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/coaches" className="text-sm text-muted-foreground hover:underline">
        ← Volver a entrenadores
      </Link>

      <Suspense fallback={<p className="mt-6 text-muted-foreground">Cargando perfil…</p>}>
        <CoachProfile params={params} />
      </Suspense>
    </main>
  );
}

async function CoachProfile({ params }: Props) {
  const { id } = await params;
  const coach = await api.getCoach(id);
  if (!coach) notFound();

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-10">
        <header className="flex items-center gap-5">
          <CoachAvatar name={coach.name} className="h-20 w-20 text-2xl" />
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">{coach.name}</h1>
            <p className="text-muted-foreground">
              {coach.area} · ★ {coach.score.toFixed(1)} ({coach.reviewsCount} reseñas)
            </p>
            <div className="flex flex-wrap gap-1">
              {coach.disciplines.map((d) => <Badge key={d} variant="secondary">{d}</Badge>)}
              {coach.verified && <Badge>Verificado</Badge>}
            </div>
          </div>
        </header>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Sobre {coach.name.split(" ")[0]}</h2>
          <p className="text-muted-foreground">{coach.bio}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
            {coach.experience.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Idiomas: {coach.languages.join(", ")}
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Servicios</h2>
          <div className="space-y-3">
            {coach.services.map((s) => (
              <Card key={s.id}>
                <CardContent className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {s.description} · {s.durationMin} min
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold">{s.price} €</span>
                    <Link
                      href={`/coaches/${coach.id}/book?service=${s.id}`}
                      className={buttonVariants({ size: "sm" })}
                    >
                      Reservar
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Reseñas</h2>
          <div className="space-y-4">
            {coach.reviews.map((r) => (
              <div key={r.author + r.date} className="border-b pb-4 last:border-0">
                <p className="text-sm font-medium">
                  {r.author} <span className="text-muted-foreground">· ★ {r.rating}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <aside className="h-fit lg:sticky lg:top-6">
        <Card>
          <CardContent className="space-y-4 p-5">
            <p className="font-semibold">Próximos huecos</p>
            {coach.availability.map((dia) => (
              <div key={dia.date}>
                <p className="mb-1 text-sm capitalize text-muted-foreground">
                  {dayFormat.format(new Date(dia.date + "T12:00:00"))}
                </p>
                <div className="flex flex-wrap gap-2">
                  {dia.hours.map((h) => (
                    <Link
                      key={h}
                      href={`/coaches/${coach.id}/book?date=${dia.date}&time=${h}`}
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      {h}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
