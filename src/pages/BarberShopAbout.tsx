import { useState } from "react";
import { CalendarDays, Instagram, Loader2, MapPin, MessageCircle, Phone, Store } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { FotoLightbox } from "@/components/barbershop/FotoLightbox";
import { ProgramaSelosPublico } from "@/components/barbershop/ProgramaSelosPublico";
import { ShopHours, ShopReviews } from "@/components/barbershop/ShopProfileInfo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useAuth } from "@/contexts/AuthContext";
import { useBarbershopDetails } from "@/hooks/useBarbershopDetails";
import { enderecoCompleto, onlyDigits, rotaGoogleMaps, usuarioInstagram, whatsAppUrl } from "@/lib/utils";

export default function BarberShopAbout() {
  const { slug } = useParams();
  const { profile } = useAuth();
  const { data, isLoading, isError, refetch } = useBarbershopDetails(slug, "perfil");
  const [fotoAberta, setFotoAberta] = useState<number | null>(null);

  if (isLoading) {
    return (
      <main className="grid min-h-svh place-items-center p-4">
        <p role="status" className="flex items-center gap-3"><Loader2 aria-hidden="true" className="size-5 animate-spin" /> Carregando barbearia...</p>
      </main>
    );
  }

  if (isError || !data) {
    return (
      <main className="grid min-h-svh place-items-center px-4 py-8 text-center">
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">{isError ? "Não foi possível carregar a barbearia" : "Barbearia não encontrada"}</h1>
          <div className="flex flex-wrap justify-center gap-2">
            {isError && <Button onClick={() => void refetch()}>Tentar novamente</Button>}
            <Button asChild variant="outline"><Link to="/barbearias">Ver barbearias</Link></Button>
          </div>
        </div>
      </main>
    );
  }

  const { barbershop, feedbacks, stats } = data;
  const fotos = [...new Set((barbershop.gallery_urls ?? []).filter(Boolean))];
  const descricao = barbershop.descricao?.trim();
  const endereco = enderecoCompleto(barbershop);
  const regiao = enderecoCompleto({ bairro: barbershop.bairro, cidade: barbershop.cidade });
  const mapsHref = barbershop.endereco?.trim() && endereco ? rotaGoogleMaps(endereco, barbershop.cep) : undefined;
  const localNoMapa = [endereco, barbershop.cep?.trim()].filter(Boolean).join(", ");
  const telefone = barbershop.telefone?.trim();
  const digitos = onlyDigits(telefone);
  const instagram = usuarioInstagram(barbershop.instagram ?? "");
  const agendamentoHref = `/barbearia/${encodeURIComponent(slug!)}`;

  return (
    <div className="min-h-svh bg-background">
      <header className="border-b bg-card">
        <nav aria-label="Navegação da barbearia" className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <Button asChild variant="ghost" className="-ml-3 px-3"><Link to="/barbearias">Ver barbearias</Link></Button>
          <ThemeToggle />
        </nav>
      </header>

      <main>
        <section className="bg-[#142e24] bg-[radial-gradient(ellipse_at_top_right,#28503e,transparent_65%)] text-[#f4f8f5]">
          <div className={`mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-6 sm:py-12 ${fotos.length > 0 ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-10" : ""}`}>
            <div className="min-w-0">
              {barbershop.logo_url ? (
                <img src={barbershop.logo_url} alt="" className="size-16 rounded-2xl border border-white/20 bg-white/10 object-cover shadow-lg sm:size-20" />
              ) : (
                <span className="grid size-16 place-items-center rounded-2xl bg-white/10 text-[#a4ddbf]">
                  <Store aria-hidden="true" className="size-7" />
                </span>
              )}
              <h1 className="mt-5 w-full max-w-2xl break-words text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] [text-shadow:0_3px_22px_#0008] sm:text-6xl lg:text-7xl">{barbershop.nome}</h1>
              {regiao && (
                <p className="mt-3 flex items-start gap-2 text-base text-[#dce7df] sm:text-lg">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0" /> {regiao}
                </p>
              )}
              <Button asChild size="lg" className="mt-7 bg-[#b0e6c9] text-[#142e24] shadow-lg hover:bg-[#caefdb]">
                <Link to={agendamentoHref}><CalendarDays aria-hidden="true" /> Agendar horário</Link>
              </Button>
            </div>

            {fotos.length > 0 && (
              <Carousel key={barbershop.id} aria-label="Fotos da barbearia" className="min-w-0">
                <CarouselContent className="ml-0 [touch-action:pan-y_pinch-zoom]">
                  {fotos.map((url, index) => (
                    <CarouselItem key={url} aria-label={`${index + 1} de ${fotos.length}`} className="pl-0">
                      <button
                        type="button"
                        onClick={() => setFotoAberta(index)}
                        aria-label={`Ampliar foto ${index + 1}`}
                        className="flex h-[clamp(15rem,42vw,24rem)] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-[#0b1b15] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                      >
                        <img src={url} alt="" draggable={false} loading={index === 0 ? "eager" : "lazy"} decoding="async" className="max-h-full max-w-full object-contain" />
                      </button>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {fotos.length > 1 && (
                  <div className="mt-3 flex items-center justify-end gap-2">
                    <CarouselPrevious aria-label="Foto anterior" variant="ghost" className="static h-11 w-11 translate-y-0 border border-white/35 text-white hover:bg-white/15 hover:text-white" />
                    <CarouselNext aria-label="Próxima foto" variant="ghost" className="static h-11 w-11 translate-y-0 border border-white/35 text-white hover:bg-white/15 hover:text-white" />
                  </div>
                )}
              </Carousel>
            )}
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-9 px-5 py-9 sm:space-y-12 sm:px-6 sm:py-12">
          {(descricao || regiao) && (
            <section className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] sm:gap-10">
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Conheça a barbearia</h2>
              <div className="space-y-3">
                <p className="whitespace-pre-line break-words text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {descricao || `A ${barbershop.nome} fica em ${regiao}.`}
                </p>
                {stats.totalAvaliacoes > 0 && (
                  <p className="text-sm font-semibold text-primary">{stats.mediaAvaliacoes.toFixed(1).replace(".", ",")} de 5 · {stats.totalAvaliacoes} {stats.totalAvaliacoes === 1 ? "avaliação" : "avaliações"}</p>
                )}
              </div>
            </section>
          )}

          {(endereco || digitos || instagram || barbershop.horarios_funcionamento.some((dia) => !dia.fechado && dia.hora_abre && dia.hora_fecha)) && (
            <section className={`grid overflow-hidden rounded-3xl border border-border bg-secondary/70 ${mapsHref ? "md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]" : ""}`}>
              <div className="p-5 sm:p-7">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Planeje sua visita</h2>
                {endereco && <p className="mt-3 flex items-start gap-2 break-words text-muted-foreground"><MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" /> {endereco}</p>}
                {(mapsHref || digitos || instagram) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {mapsHref && (
                      <Button asChild variant="outline">
                        <a href={mapsHref} target="_blank" rel="noopener noreferrer">Traçar rota</a>
                      </Button>
                    )}
                    {telefone && digitos && (
                      <>
                        <Button asChild variant="outline">
                          <a href={whatsAppUrl(telefone)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> WhatsApp</a>
                        </Button>
                        <Button asChild variant="outline">
                          <a href={`tel:${telefone.startsWith("+") ? "+" : ""}${digitos}`}><Phone aria-hidden="true" /> {telefone}</a>
                        </Button>
                      </>
                    )}
                    {instagram && (
                      <Button asChild variant="outline">
                        <a href={`https://www.instagram.com/${encodeURIComponent(instagram)}/`} target="_blank" rel="noopener noreferrer">
                          <Instagram aria-hidden="true" /> Instagram
                        </a>
                      </Button>
                    )}
                  </div>
                )}
                <ShopHours horarios={barbershop.horarios_funcionamento} />
              </div>
              {mapsHref && (
                <iframe
                  title={`Mapa com a localização de ${barbershop.nome}`}
                  src={`https://maps.google.com/maps?output=embed&hl=pt-BR&q=${encodeURIComponent(localNoMapa)}`}
                  className="h-72 min-w-0 w-full border-t border-border bg-muted md:h-full md:min-h-80 md:border-l md:border-t-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  allowFullScreen
                />
              )}
            </section>
          )}

          <ShopReviews feedbacks={feedbacks} />
          <ProgramaSelosPublico barbeariaId={barbershop.id} servicos={barbershop.servicos} semLogin={!profile} />
          <div className="flex justify-center border-t border-border pt-7">
            <Button asChild size="lg">
              <Link to={agendamentoHref}><CalendarDays aria-hidden="true" /> Agendar horário</Link>
            </Button>
          </div>
        </div>
      </main>

      <FotoLightbox fotos={fotos} nome={barbershop.nome} index={fotoAberta} onIndexChange={setFotoAberta} />
    </div>
  );
}
