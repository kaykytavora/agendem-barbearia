import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { NavBar } from "@/components/NavBar";
import { Button } from "@/components/ui/button";

const contatoPrivacidade = import.meta.env.VITE_PRIVACY_CONTACT_EMAIL?.trim();
const classeLink = "font-semibold text-primary underline underline-offset-4";

function PoliticaDePrivacidade() {
  return (
    <>
      <section>
        <h2>Quais dados usamos e por quê?</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Conta e acesso.</strong> Usamos seu e-mail e sua senha para autenticar sua conta. O e-mail também permite recuperar o acesso. No cadastro, usamos seu nome para identificar seu perfil e, quando solicitado, o telefone como meio de contato.</li>
          <li><strong>Login com Google.</strong> Ao escolher essa opção, o Agendem usa o nome e o e-mail disponibilizados pelo Google para identificar ou criar seu perfil de cliente.</li>
          <li><strong>Agendamentos.</strong> Usamos o nome, o telefone, o e-mail quando informado e os detalhes da reserva para marcar o serviço, permitir o acompanhamento e viabilizar o contato sobre o atendimento. Isso também se aplica aos agendamentos sem conta.</li>
          <li><strong>Busca por região.</strong> Quando você escolhe usar a localização e autoriza o navegador, usamos as coordenadas para identificar sua cidade. Quando você informa um CEP, ele ajuda a preencher o endereço ou a identificar sua região.</li>
          <li><strong>Perfil da barbearia.</strong> Dados comerciais como endereço, fotos, serviços, preços e profissionais podem aparecer no perfil público publicado pela barbearia.</li>
        </ul>
      </section>

      <section>
        <h2>Quem recebe os dados?</h2>
        <p>A equipe da barbearia escolhida tem acesso aos dados necessários para organizar a reserva e prestar o atendimento. O Supabase fornece a autenticação e o armazenamento do aplicativo. O Google participa do login quando você escolhe entrar com essa conta.</p>
        <p>O ViaCEP recebe o CEP para consultar o endereço. BigDataCloud e OpenStreetMap podem receber coordenadas para identificar a cidade. Quando um assistente usa o Gemini, o Google pode receber o texto enviado e o contexto usado para responder.</p>
      </section>

      <section>
        <h2>Armazenamento no navegador e histórico</h2>
        <p>O navegador guarda dados de sessão para manter o acesso ativo. O histórico de agendamentos permite consultar e gerenciar as reservas. Alguns registros podem ser preservados quando houver obrigação legal ou necessidade de exercer direitos.</p>
      </section>

      <section>
        <h2>Seus direitos e solicitações</h2>
        <p>A LGPD prevê direitos como confirmar o tratamento, acessar e corrigir seus dados, obter informações sobre compartilhamento e solicitar bloqueio, anonimização ou eliminação quando aplicável.</p>
        <p>Clientes podem atualizar o perfil e solicitar a exclusão da conta em <Link className={classeLink} to="/client-settings">Configurações da conta</Link> após entrar. Para dados ligados ao atendimento de uma barbearia, use o contato informado no perfil dela, quando disponível.</p>
        {contatoPrivacidade && (
          <p>Para solicitações sobre os dados tratados pelo Agendem, escreva para <a className={classeLink} href={`mailto:${contatoPrivacidade}`}>{contatoPrivacidade}</a>.</p>
        )}
        <p>Saiba mais sobre seus direitos na página da <a className={classeLink} href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares">Agência Nacional de Proteção de Dados (ANPD)</a>.</p>
      </section>
    </>
  );
}

function TermosDeUso() {
  return (
    <>
      <section>
        <h2>Uso do Agendem</h2>
        <p>O Agendem permite encontrar barbearias, reservar horários e acompanhar agendamentos. As equipes usam o painel para administrar serviços, profissionais e horários. A barbearia escolhida é responsável pela execução do atendimento e pelas condições do serviço que oferece.</p>
      </section>

      <section>
        <h2>Conta e segurança</h2>
        <p>Informe dados atualizados, mantenha suas credenciais em sigilo e use apenas contas e painéis que você tem autorização para acessar. Dados de clientes disponíveis no painel devem ser usados para as atividades relacionadas ao atendimento.</p>
      </section>

      <section>
        <h2>Reservas e perfil público</h2>
        <p>Confira o serviço, o preço informado, o profissional e o horário ao reservar. Se precisar cancelar ou alterar um horário, use as opções disponíveis no agendamento ou entre em contato com a barbearia. A equipe deve manter atualizados os preços, horários e demais dados que publica no perfil.</p>
      </section>

      <section>
        <h2>Dados pessoais</h2>
        <p>Veja quais dados são usados, para quais finalidades e como exercer seus direitos na <Link className={classeLink} to="/privacidade">Política de Privacidade</Link>.</p>
      </section>
    </>
  );
}

export default function InformacoesLegais({ documento }: { documento: "privacidade" | "termos" }) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const titulo = useRef<HTMLHeadingElement>(null);
  const privacidade = documento === "privacidade";

  useEffect(() => {
    window.scrollTo(0, 0);
    titulo.current?.focus({ preventScroll: true });
  }, [documento]);

  return (
    <div className="min-h-svh bg-background text-foreground">
      <NavBar />
      <main className="mx-auto max-w-3xl px-5 py-6 sm:px-8 sm:py-10">
        {state?.origem === "login" ? (
          <Button variant="ghost" className="-ml-3 min-h-11 px-3" onClick={() => navigate(-1)}>
            <ArrowLeft aria-hidden="true" /> Voltar ao login
          </Button>
        ) : (
          <Button asChild variant="ghost" className="-ml-3 min-h-11 px-3">
            <Link to="/sobre"><ArrowLeft aria-hidden="true" /> Sobre o Agendem</Link>
          </Button>
        )}
        <article className="mt-4 rounded-2xl border border-border bg-card p-5 sm:p-8">
          <h1 ref={titulo} tabIndex={-1} className="text-3xl font-bold tracking-tight outline-none sm:text-4xl">
            {privacidade ? "Política de Privacidade e LGPD" : "Termos de Uso"}
          </h1>
          <div className="mt-7 space-y-6 break-words text-sm leading-relaxed text-muted-foreground sm:text-base [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_p+p]:mt-2">
            {privacidade ? <PoliticaDePrivacidade /> : <TermosDeUso />}
          </div>
        </article>
      </main>
    </div>
  );
}
