import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">No encontramos a este entrenador</h1>
      <p className="mt-2 text-muted-foreground">Puede que ya no esté disponible.</p>
      <Link href="/coaches" className={buttonVariants({ className: "mt-6" })}>
        Ver todos los entrenadores
      </Link>
    </main>
  );
}
