import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-[#10241e] bg-[radial-gradient(ellipse_at_72%_10%,#265341_0%,transparent_65%)] text-[#f5f8f4]">
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_0.95fr] lg:gap-14 lg:py-20">
        <div>
          <h1 className="max-w-xl text-[clamp(2.125rem,4.65vw,4.4rem)] font-extrabold leading-[1.05] tracking-[-0.055em]">
            Agende seu corte. <span className="block text-[#a4ddbf]">Organize sua barbearia.</span>
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-[#d5e4da] sm:text-lg">
            Encontre uma barbearia e reserve pelo celular. Se você faz parte de uma equipe, gerencie os atendimentos no painel do Agendem.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 [--ring:150_46%_76%] [--background:160_38%_10%]">
            <Button asChild className="h-11 bg-[#b0e6c9] text-[#10241e] shadow-[0_8px_20px_-8px_#8ad9b096] hover:bg-[#caefdb]">
              <Link to="/barbearias">Encontrar barbearias <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="outline" className="h-11 border-[#a4ddbf]/50 bg-white/5 text-[#f5f8f4] hover:bg-white/15 hover:text-white">
              <Link to="/login">Acessar painel da barbearia</Link>
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-[0_28px_60px_-18px_#030e0bbf]">
          <img
            src="/login-barbearia.jpg"
            alt="Barbeiro cortando o cabelo de um cliente"
            className="aspect-[4/3] w-full object-cover object-[65%_center] sm:aspect-[16/10] lg:aspect-[5/4]"
            fetchPriority="high"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10241e]/35 via-transparent" />
        </div>
      </div>
    </section>
  );
}
