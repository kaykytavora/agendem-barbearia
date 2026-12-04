# Changelog

Todas as mudanças importantes do **agendem** estão registradas neste arquivo.

---

## [2.0.0] – Em desenvolvimento (entrega final da disciplina)

Versão desenvolvida no Projeto de Extensão, na modalidade **Melhoria de Projeto Existente**. O foco foi corrigir problemas da versão 1.0 e adicionar recursos que ajudem a pequena barbearia a se organizar e fidelizar clientes.

### ⭐ Adicionado
- **Assistente de IA para o cliente** (Google Gemini): chat que sugere barbearias, serviços e horários livres a partir de perguntas em linguagem natural, como "corte com barba até R$ 60". ([#1](https://github.com/kaykytavora/agendem-barbearia/pull/1))
- **Assistente de IA para a barbearia:** monta agendamentos a partir de um texto (ex.: "marca o João amanhã às 15h"), que o barbeiro confere e confirma, e responde perguntas sobre o movimento. ([#1](https://github.com/kaykytavora/agendem-barbearia/pull/1))
- **Confirmação dos dois lados:** cliente e barbearia confirmam cada agendamento. ([#2](https://github.com/kaykytavora/agendem-barbearia/pull/2))
- **Link de acompanhamento:** o cliente acompanha o agendamento por um link, sem precisar entrar na conta. ([#2](https://github.com/kaykytavora/agendem-barbearia/pull/2))
- **Cartão de selos:** programa de fidelidade digital configurado pelo dono (prêmio, quantidade de selos e serviços que contam), com crédito automático e resgate de prêmios. ([#4](https://github.com/kaykytavora/agendem-barbearia/pull/4))
- **Login com Google** para clientes. ([#5](https://github.com/kaykytavora/agendem-barbearia/pull/5))
- **Primeiros passos:** checklist de configuração inicial para o dono e tour de apresentação para o cliente.
- **Verificação em duas etapas (MFA)** para o dono e a equipe, com código de aplicativo autenticador. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Página de cada profissional,** com detalhes e informações. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Registro de não comparecimento** no fechamento do atendimento. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Desativação da barbearia** sem perder o histórico dos clientes. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Profissional responsável por serviço.** ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Combinação de serviços:** vários serviços no mesmo atendimento (ex.: corte e barba), exibidos num único bloco na agenda.
- **Barbearias favoritas** para o cliente.
- **Página de Desempenho:** cortes, cancelamentos, clientes novos e recorrentes, selos e prêmios do mês.
- **Páginas de política de privacidade e termos de uso.**
- **Instagram no perfil da barbearia.**

### ⚡ Melhorado
- **Busca de barbearias** por nome, bairro, cidade ou CEP, com as barbearias da região do cliente em primeiro lugar. ([#3](https://github.com/kaykytavora/agendem-barbearia/pull/3))
- **Layout responsivo:** menu, navegação, janelas e etapas do agendamento ajustados para celular. ([#6](https://github.com/kaykytavora/agendem-barbearia/pull/6))
- **Nova identidade visual:** logo, ícones, cores, fonte Poppins e telas de login redesenhadas. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Agenda redesenhada,** com nova barra de navegação e escolha de profissional mais clara. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Agendamentos marcados pela equipe** já nascem confirmados. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Assistente do cliente mais preciso,** reconhecendo o tipo de serviço e sugerindo só horários realmente livres.
- **Página inicial e perfil das barbearias** redesenhados.

### 🔧 Corrigido
- **Busca por localização** que falhava com CEPs digitados de formas diferentes. ([#3](https://github.com/kaykytavora/agendem-barbearia/pull/3))
- **Telas que cortavam conteúdo** em celulares. ([#6](https://github.com/kaykytavora/agendem-barbearia/pull/6))

### 🔒 Segurança
- **Verificação em duas etapas (MFA)** para as contas da equipe, que têm acesso aos dados dos clientes. ([#7](https://github.com/kaykytavora/agendem-barbearia/pull/7))
- **Chave da IA protegida:** o Gemini é chamado por funções no servidor, sem expor a chave no navegador e sem enviar dados pessoais dos clientes. ([#1](https://github.com/kaykytavora/agendem-barbearia/pull/1))

---

## [1.1.0] – 30/10/2026

Reorganização da base do projeto antes do início das melhorias.

### ⭐ Adicionado
- **Senha provisória:** o dono cadastra o funcionário, que troca a senha no primeiro acesso.
- **Bloqueio de horários em conflito** para o mesmo profissional.

### ⚡ Melhorado
- **Banco de dados reorganizado** em migrações numeradas, substituindo dezenas de scripts SQL avulsos.
- **Cadastro de funcionários** feito por uma função no servidor.

### 🗑️ Removido
- **Convites de funcionários por e-mail,** substituídos pelo cadastro direto.
- **Programa de fidelidade antigo,** substituído pelo cartão de selos na versão 2.0.

---

## [1.0.0] – 01/04/2026

Primeira versão do agendem.

### ⭐ Adicionado
- Agendamento online com escolha de serviço, profissional e horário.
- Agendamento sem conta, com verificação por telefone.
- Perfis de cliente, funcionário e administrador.
- Painel do cliente com histórico e avaliações.
- Página pública da barbearia, com link e QR Code.
- Gestão de serviços, equipe, horários, pausas e férias.
- Notificações em tempo real e comprovante de agendamento em PDF.
- Aplicativo instalável (PWA).

---

## Equipe

| Integrante | Papel |
|---|---|
| Kayky Pereira Távora | Líder técnico / Desenvolvimento |
| Eduardo da Silva Dominguês | Líder de projeto / Segurança |
| Daniel Ponte Arruda | Gestão de projeto e documentação |
| Fernando Alves Sobrinho | Desenvolvimento |
| Isabelle Skirda Trindade | Dados |
| João Vitor Valentini | Dados |
| Lucas Toneli dos Santos | Desenvolvimento e testes |
