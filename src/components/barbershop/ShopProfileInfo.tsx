import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { FeedbackWithProfile } from "@/hooks/useBarbershopDetails";
import { horariosDaSemana, type HorarioDia } from "@/lib/horarios";

export function ShopHours({ horarios, noAgendamento = false }: { horarios: HorarioDia[]; noAgendamento?: boolean }) {
  const semana = horariosDaSemana(horarios);
  if (!semana.some((d) => d.horario)) return null;
  const Titulo = noAgendamento ? "h2" : "h3";

  return (
    <div className={noAgendamento ? "rounded-3xl border bg-card p-5" : "mt-7 border-t border-border pt-5"}>
      <Titulo className={noAgendamento ? "mb-3 text-lg font-bold" : "mb-3 text-base font-bold"}>
        {noAgendamento ? "Horários" : "Horários de funcionamento"}
      </Titulo>
      <dl className="space-y-1.5 text-sm">
        {semana.map((d) => {
          const hoje = d.dia === new Date().getDay();
          return (
            <div key={d.dia} className={`flex justify-between gap-3 ${hoje ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
              <dt>{d.nome}{hoje && <span className="sr-only"> (hoje)</span>}</dt>
              <dd className="text-right tabular-nums">{d.horario ?? "Fechado"}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export function ShopReviews({ feedbacks }: { feedbacks: FeedbackWithProfile[] }) {
  if (!feedbacks.length) return null;

  return (
    <section className="border-t border-border pt-8 sm:pt-10">
      <h2 className="mb-5 text-2xl font-bold sm:text-3xl">Avaliações</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {feedbacks.map((feedback) => (
          <li key={feedback.id} className="flex gap-3 rounded-2xl border bg-card p-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={feedback.profiles?.avatar_url || undefined} alt="" />
              <AvatarFallback>{feedback.anonimo ? "A" : feedback.profiles?.name?.charAt(0) || "U"}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold">{feedback.anonimo ? "Anônimo" : feedback.profiles?.name || "Cliente"}</p>
                <div className="flex" role="img" aria-label={`${feedback.rating || 0} de 5 estrelas`}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${i < (feedback.rating || 0) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              {feedback.comment && <p className="mt-1 text-sm text-muted-foreground">{feedback.comment}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
