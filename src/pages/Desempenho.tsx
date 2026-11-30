import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CalendarX2, ChevronLeft, ChevronRight, Gift, Scissors, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { DashboardLayout } from "@/layouts/DashboardLayout";

type ResumoMensal = Database["public"]["Functions"]["desempenho_barbearia"]["Returns"][number];

const indicadores = [
  { campo: "cortes", titulo: "Cortes realizados", Icon: Scissors },
  { campo: "cancelamentos", titulo: "Cancelamentos", Icon: CalendarX2 },
  { campo: "clientes_recorrentes", titulo: "Clientes recorrentes", Icon: UsersRound },
  { campo: "resgates", titulo: "Resgates de selos", Icon: Gift },
] as const;

const numeros = new Intl.NumberFormat("pt-BR");
const variacao = new Intl.NumberFormat("pt-BR", { signDisplay: "exceptZero" });
const calendarioBarbearia = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo", year: "numeric", month: "numeric",
});
const nomeMes = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", month: "long", year: "numeric" });

function mesSelecionado(deslocamento: number) {
  const partes = calendarioBarbearia.formatToParts(new Date());
  const ano = Number(partes.find(({ type }) => type === "year")?.value);
  const mes = Number(partes.find(({ type }) => type === "month")?.value);
  return new Date(Date.UTC(ano, mes - 1 + deslocamento, 1));
}

function BarraRanking({ valor, maximo }: { valor: number; maximo: number }) {
  return (
    <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-muted">
      <div className="h-full rounded-full bg-primary" style={{ width: `${valor / Math.max(maximo, 1) * 100}%` }} />
    </div>
  );
}

function Resumo({ atual, anterior }: { atual: ResumoMensal; anterior: ResumoMensal }) {
  const cortesAnteriores = new Map(anterior.profissionais.map(({ id, cortes }) => [id, cortes]));
  const fidelidade = [
    { titulo: "Selos gerados", valor: atual.selos },
    { titulo: "Clientes com selos do mês no cartão", valor: atual.clientes_com_selos },
    { titulo: "Prêmios entregues", valor: atual.premios_entregues },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {indicadores.map(({ campo, titulo, Icon }) => {
          const diferenca = atual[campo] - anterior[campo];
          return (
            <Card key={campo} className="p-3.5 sm:p-5">
              <dt className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Icon className="hidden h-4 w-4 shrink-0 text-primary sm:block" aria-hidden="true" />
                {titulo}
              </dt>
              <dd className="mt-2 text-3xl font-bold tabular-nums">{numeros.format(atual[campo])}</dd>
              <dd className="mt-1 text-xs text-muted-foreground">{variacao.format(diferenca)} vs. mês anterior</dd>
            </Card>
          );
        })}
      </dl>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="text-lg">Cortes por profissional</CardTitle>
            <CardDescription>Cortes concluídos e comparação com o mês anterior.</CardDescription>
          </CardHeader>
          <CardContent>
            {atual.profissionais.length ? (
              <ol className="space-y-4">
                {atual.profissionais.map((pessoa) => (
                  <li key={pessoa.id ?? "sem-profissional"} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <div className="min-w-0 break-words font-medium">
                        {pessoa.nome}{pessoa.dono && <Badge variant="secondary" className="ml-2">Dono</Badge>}
                      </div>
                      <span className="shrink-0 font-semibold tabular-nums">{numeros.format(pessoa.cortes)} cortes</span>
                    </div>
                    <BarraRanking valor={pessoa.cortes} maximo={atual.profissionais[0].cortes} />
                    <p className="text-xs text-muted-foreground">
                      {numeros.format(pessoa.atendimentos)} atend. no mês · {numeros.format(cortesAnteriores.get(pessoa.id) ?? 0)} cortes no mês anterior
                    </p>
                  </li>
                ))}
              </ol>
            ) : <p className="text-sm text-muted-foreground">Nenhum atendimento concluído neste mês.</p>}
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="text-lg">Serviços mais realizados</CardTitle>
            <CardDescription>Quantidade de vezes que cada serviço foi concluído no mês.</CardDescription>
          </CardHeader>
          <CardContent>
            {atual.servicos.length ? (
              <ol className="space-y-4">
                {atual.servicos.map((servico) => (
                  <li key={servico.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="min-w-0 break-words font-medium">{servico.nome}</span>
                      <span className="shrink-0 font-semibold tabular-nums">{numeros.format(servico.realizados)}</span>
                    </div>
                    <BarraRanking valor={servico.realizados} maximo={atual.servicos[0].realizados} />
                  </li>
                ))}
              </ol>
            ) : <p className="text-sm text-muted-foreground">Nenhum serviço concluído neste mês.</p>}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Atendimentos e clientes</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt>Atendimentos concluídos</dt><dd className="font-semibold tabular-nums">{numeros.format(atual.atendimentos)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Clientes novos</dt><dd className="font-semibold tabular-nums">{numeros.format(atual.clientes_novos)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Clientes recorrentes</dt><dd className="font-semibold tabular-nums">{numeros.format(atual.clientes_recorrentes)}</dd></div>
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">Clientes recorrentes são os que já tinham vindo ou voltaram no próprio mês. Cancelamentos incluem faltas registradas como cancelamento.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Fidelidade</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              {fidelidade.map(({ titulo, valor }) => (
                <div key={titulo} className="flex justify-between gap-3"><dt>{titulo}</dt><dd className="font-semibold tabular-nums">{numeros.format(valor)}</dd></div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function Desempenho() {
  const { user, barbeariaId } = useAuth();
  const [deslocamento, setDeslocamento] = useState(0);
  const mes = mesSelecionado(deslocamento);
  const mesISO = mes.toISOString().slice(0, 10);

  const desempenho = useQuery({
    queryKey: ["desempenho-barbearia", user?.id, barbeariaId, mesISO],
    enabled: !!user && !!barbeariaId,
    queryFn: async () => {
      if (!barbeariaId) throw new Error("Barbearia indisponível.");
      const { data, error } = await supabase.rpc("desempenho_barbearia", { p_barbearia: barbeariaId, p_mes: mesISO });
      if (error) throw error;
      const [atual, anterior] = data;
      if (!atual || !anterior || atual.mes !== mesISO) throw new Error("Período indisponível.");
      return { atual, anterior };
    },
  });

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-5 p-4 sm:space-y-6 sm:p-6 lg:p-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Desempenho</h1>
            <p className="mt-1 text-sm text-muted-foreground">Acompanhe os cortes, os serviços e o retorno dos clientes.</p>
          </div>
          <div role="group" aria-label="Mês do relatório" className="flex items-center gap-1 rounded-lg border bg-card p-1">
            <Button type="button" variant="ghost" size="icon" aria-label="Mês anterior" onClick={() => setDeslocamento((valor) => valor - 1)}>
              <ChevronLeft aria-hidden="true" />
            </Button>
            <span aria-live="polite" className="min-w-[8rem] px-1 text-center text-sm font-medium capitalize">{nomeMes.format(mes)}</span>
            <Button type="button" variant="ghost" size="icon" aria-label="Próximo mês" disabled={deslocamento === 0} onClick={() => setDeslocamento((valor) => Math.min(valor + 1, 0))}>
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </header>

        {!barbeariaId ? (
          <p role="status" className="text-sm text-muted-foreground">Sua conta precisa estar vinculada a uma barbearia para abrir o relatório.</p>
        ) : desempenho.isLoading ? (
          <div role="status" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <span className="sr-only">Carregando desempenho</span>
            {indicadores.map(({ campo }) => <Skeleton key={campo} className="h-28" />)}
          </div>
        ) : desempenho.isError ? (
          <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
            <p role="alert" className="text-sm">Não foi possível carregar o desempenho.</p>
            <Button type="button" variant="outline" size="sm" disabled={desempenho.isFetching} onClick={() => void desempenho.refetch()}>Tentar novamente</Button>
          </Card>
        ) : desempenho.data && <Resumo {...desempenho.data} />}
      </div>
    </DashboardLayout>
  );
}
