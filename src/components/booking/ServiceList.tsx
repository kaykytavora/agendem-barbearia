import { useState } from "react";
import { Check, Clock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatBRL, normalizarBusca } from "@/lib/utils";

export interface ServiceOption {
  id: string;
  nome: string;
  duracao_minutos: number;
  valor: number;
  descricao?: string | null;
  categoria_id?: string | null;
  categoria_id_2?: string | null;
}

interface ServiceListProps {
  services: ServiceOption[];
  categorias: { id: string; nome: string }[];
  /** Serviços marcados; dá para combinar vários (ex.: corte + luzes) */
  selectedIds: string[];
  onToggle: (id: string) => void;
}

type Ordem = "nome" | "preco-asc" | "preco-desc" | "duracao";

const compararNome = (a: { nome: string }, b: { nome: string }) => a.nome.localeCompare(b.nome, "pt-BR");
const comparadores: Record<Ordem, (a: ServiceOption, b: ServiceOption) => number> = {
  nome: compararNome,
  "preco-asc": (a, b) => a.valor - b.valor || compararNome(a, b),
  "preco-desc": (a, b) => b.valor - a.valor || compararNome(a, b),
  duracao: (a, b) => a.duracao_minutos - b.duracao_minutos || compararNome(a, b),
};

const classeSelect = "h-11 w-full min-w-0 rounded-xl border border-input bg-card px-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function ServiceList({ services, categorias, selectedIds, onToggle }: ServiceListProps) {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");
  const [ordem, setOrdem] = useState<Ordem>("nome");

  const opcoes = [...categorias].sort(compararNome);
  const nomesCategorias = new Map(opcoes.map(({ id, nome }) => [id, nome]));
  const categoriaAtiva = nomesCategorias.has(categoria) ? categoria : "";
  const consulta = normalizarBusca(busca);
  const termos = consulta.split(" ").filter(Boolean);
  const aplicouFiltros = Boolean(consulta || categoriaAtiva);

  const resultados = services.filter((servico) => {
    const ids = [servico.categoria_id ?? "", servico.categoria_id_2 ?? ""];
    if (categoriaAtiva && !ids.includes(categoriaAtiva)) return false;
    if (!termos.length) return true;

    const texto = normalizarBusca([servico.nome, servico.descricao, ...ids.map((id) => nomesCategorias.get(id))].join(" "));
    return termos.every((termo) => texto.includes(termo));
  }).sort(comparadores[ordem]);

  return (
    <div className="grid gap-2.5">
      <div className="mb-1 flex flex-wrap items-end gap-2.5">
        <label className="min-w-[min(100%,13rem)] flex-[2]">
          <span className="mb-1 block text-xs font-semibold text-muted-foreground">Buscar serviço</span>
          <span className="relative block">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" value={busca} onChange={(event) => setBusca(event.target.value)}
              placeholder="Ex.: corte ou barba" className="h-11 rounded-xl pl-9" />
          </span>
        </label>
        {opcoes.length > 0 && (
          <label className="min-w-[7rem] flex-1">
            <span className="mb-1 block text-xs font-semibold text-muted-foreground">Categoria</span>
            <select value={categoriaAtiva} onChange={(event) => setCategoria(event.target.value)} className={classeSelect}>
              <option value="">Todas</option>
              {opcoes.map((opcao) => <option key={opcao.id} value={opcao.id}>{opcao.nome}</option>)}
            </select>
          </label>
        )}
        <label className="min-w-[8.25rem] flex-1">
          <span className="mb-1 block text-xs font-semibold text-muted-foreground">Ordenar por</span>
          <select value={ordem} onChange={(event) => setOrdem(event.target.value as Ordem)} className={classeSelect}>
            <option value="nome">Nome (A–Z)</option>
            <option value="preco-asc">Menor preço</option>
            <option value="preco-desc">Maior preço</option>
            <option value="duracao">Menor duração</option>
          </select>
        </label>
      </div>

      <p role="status" className="sr-only">
        {aplicouFiltros && `${resultados.length} ${resultados.length === 1 ? "serviço encontrado" : "serviços encontrados"}`}
      </p>
      {resultados.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border px-4 py-6 text-center">
          <p className="font-semibold">Nenhum serviço encontrado</p>
          <Button type="button" variant="link" onClick={() => { setBusca(""); setCategoria(""); }}>
            Limpar filtros
          </Button>
        </div>
      )}

      {resultados.map((service) => {
        const selected = selectedIds.includes(service.id);
        return (
          <button
            key={service.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onToggle(service.id)}
            className={cn(
              "group flex w-full items-center gap-3.5 rounded-2xl border bg-card px-4 py-3.5 text-left",
              "shadow-brand-sm transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
              selected
                ? "border-primary/70 bg-primary/[0.06] shadow-brand-md"
                : "border-border/60 hover:-translate-y-0.5 hover:border-border hover:shadow-brand-md motion-reduce:hover:translate-y-0",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-200",
                selected ? "border-primary bg-primary text-primary-foreground" : "border-input group-hover:border-primary/50",
              )}
            >
              <Check className={cn("h-3 w-3 transition-transform duration-200", selected ? "scale-100" : "scale-0")} strokeWidth={3} />
            </span>

            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="truncate font-semibold">{service.nome}</p>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {service.duracao_minutos} min
              </p>
              {service.descricao && <p className="line-clamp-2 text-sm text-muted-foreground">{service.descricao}</p>}
            </div>

            <span className={cn("shrink-0 font-display text-base font-bold tabular-nums sm:text-lg", selected && "text-primary")}>
              {formatBRL(service.valor)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
