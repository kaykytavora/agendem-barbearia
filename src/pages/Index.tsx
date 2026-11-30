import { ArrowRight, CalendarDays, MapPin, Scissors, Stamp, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "@/components/Hero";
import { NavBar } from "@/components/NavBar";
import { Button } from "@/components/ui/button";

const recursosCliente = [
  { icone: MapPin, texto: "Veja barbearias, serviços, preços e profissionais." },
  { icone: CalendarDays, texto: "Escolha um horário disponível e acompanhe a reserva." },
  { icone: Stamp, texto: "Consulte seu cartão de selos nas barbearias participantes." },
];

const recursosBarbearia = [
  { icone: CalendarDays, texto: "Organize a agenda e registre a conclusão dos atendimentos." },
  { icone: UsersRound, texto: "Cadastre sua equipe e configure horários e ausências." },
  { icone: Scissors, texto: "Divulgue o link do seu perfil com os serviços e preços." },
];

export default function Index() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <NavBar />
      <main className="flex-1">
        <Hero />
        <div className="border-y border-border bg-secondary/60">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 py-8 sm:px-8 sm:py-10 md:grid-cols-2 md:gap-6">
            <section className="rounded-2xl border border-border bg-card p-5 shadow-brand-sm sm:p-7" aria-labelledby="para-clientes">
              <h2 id="para-clientes" className="text-2xl font-bold tracking-tight">Para quem quer agendar</h2>
              <ul className="mt-5 space-y-3 text-muted-foreground">
                {recursosCliente.map(({ icone: Icone, texto }) => (
                  <li key={texto} className="flex items-start gap-3">
                    <Icone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                    {texto}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5 shadow-brand-sm sm:p-7" aria-labelledby="para-barbearias">
              <h2 id="para-barbearias" className="text-2xl font-bold tracking-tight">Para quem gerencia a barbearia</h2>
              <ul className="mt-5 space-y-3 text-muted-foreground">
                {recursosBarbearia.map(({ icone: Icone, texto }) => (
                  <li key={texto} className="flex items-start gap-3">
                    <Icone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                    {texto}
                  </li>
                ))}
              </ul>
              <Button asChild variant="link" className="mt-3 min-h-11 p-0">
                <Link to="/register-barbershop">Cadastrar minha barbearia <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </section>
          </div>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 px-5 py-3 text-sm text-muted-foreground sm:px-8" aria-label="Informações legais">
        <Link to="/privacidade" className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-primary hover:underline">Política de Privacidade</Link>
        <Link to="/termos-de-uso" className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-primary hover:underline">Termos de Uso</Link>
      </footer>
    </div>
  );
}
