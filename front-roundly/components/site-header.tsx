import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold">Roundly</Link>
        <nav className="flex items-center gap-2">
          <Link href="/coaches" className={buttonVariants({ variant: "ghost" })}>Entrenadores</Link>
          <Link href="/events" className={buttonVariants({ variant: "ghost" })}>Eventos</Link>
          <Link href="/login" className={buttonVariants()}>Entrar</Link>
        </nav>
      </div>
    </header>
  );
}
