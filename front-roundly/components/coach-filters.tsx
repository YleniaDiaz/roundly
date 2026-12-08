import { DISCIPLINES, AREAS } from "@/lib/api/types";

const selectClass = "h-10 w-full rounded-md border bg-background px-3 text-sm";

export function CoachFilters({
  discipline = "",
  area = "",
  order,
}: {
  discipline?: string;
  area?: string;
  order: string;
}) {
  return (
    <form action="/coaches" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
      <select name="discipline" defaultValue={discipline} className={selectClass}>
        <option value="">Cualquier disciplina</option>
        {DISCIPLINES.map((d) => <option key={d} value={d}>{d}</option>)}
      </select>
      <select name="area" defaultValue={area} className={selectClass}>
        <option value="">Toda la isla</option>
        {AREAS.map((z) => <option key={z} value={z}>{z}</option>)}
      </select>
      <select name="order" defaultValue={order} className={selectClass}>
        <option value="rating">Mejor valorados</option>
        <option value="price">Precio: menor a mayor</option>
      </select>
      <button
        type="submit"
        className="h-10 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground"
      >
        Filtrar
      </button>
    </form>
  );
}
