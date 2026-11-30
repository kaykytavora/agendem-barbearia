import { useState } from "react";
import { FotoLightbox } from "@/components/barbershop/FotoLightbox";
import { ShopHours } from "@/components/barbershop/ShopProfileInfo";
import { LazyImage } from "@/components/LazyImage";
import type { HorarioDia } from "@/lib/horarios";

interface ShopBookingAsideProps {
  nome: string;
  fotos: string[];
  horarios: HorarioDia[];
}

export function ShopBookingAside({ nome, fotos, horarios }: ShopBookingAsideProps) {
  const [fotoAberta, setFotoAberta] = useState<number | null>(null);

  return (
    <aside aria-label="Informações da barbearia" className="min-w-0 space-y-4">
      <ShopHours horarios={horarios} noAgendamento />
      {fotos.length > 0 && (
        <section className="rounded-3xl border bg-card p-5">
          <h2 className="mb-3 text-lg font-bold">Fotos</h2>
          <div className="grid grid-cols-2 gap-2">
            {fotos.slice(0, 4).map((url, index) => (
              <button
                key={url}
                type="button"
                onClick={() => setFotoAberta(index)}
                aria-label={`Ampliar foto ${index + 1} da ${nome}`}
                className="overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <LazyImage src={url} alt="" className="aspect-square w-full" />
              </button>
            ))}
          </div>
          <FotoLightbox fotos={fotos} nome={nome} index={fotoAberta} onIndexChange={setFotoAberta} />
        </section>
      )}
    </aside>
  );
}
