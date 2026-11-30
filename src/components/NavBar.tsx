import { Link } from "react-router-dom";
import { AgendemIcon } from "@/components/AgendemIcon";
import { Button } from "@/components/ui/button";

export function NavBar() {
  return (
    <header className="border-b border-border bg-card">
      <nav aria-label="Navegação pública" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link to="/sobre" className="inline-flex min-h-11 items-center gap-2.5 rounded-md text-2xl font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <AgendemIcon className="size-7 text-primary" />
          <span>agendem<span className="text-primary">.</span></span>
        </Link>
        <Button asChild variant="outline" className="min-h-11">
          <Link to="/">Entrar</Link>
        </Button>
      </nav>
    </header>
  );
}
