import { DISCIPLINES, AREAS } from "@/lib/api/types";

const selectClass =
  "h-10 w-full rounded-md border bg-background px-3 text-sm";

export function HeroSearch() {
  return (
    <section className="bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Entrena con los mejores entrenadores de lucha de Gran Canaria
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Reserva clases privadas o apúntate a seminarios y eventos.
        </p>

        <form
          action="/coaches"
          className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-[1fr_1fr_auto]"
        >
          <select name="discipline" className={selectClass} defaultValue="">
            <option value="">Cualquier disciplina</option>
            {DISCIPLINES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select name="area" className={selectClass} defaultValue="">
            <option value="">Toda la isla</option>
            {AREAS.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
          <button
            type="submit"
            className="h-10 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground"
          >
            Buscar
          </button>
        </form>
      </div>
    </section>
  );
}
