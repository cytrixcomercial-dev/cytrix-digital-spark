import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { CtaSection } from "@/components/site/CtaSection";
import { Button } from "@/components/ui/button";
import { CalendarCheck, ShieldCheck, FileText, Users } from "lucide-react";

export const Route = createFileRoute("/agentes-de-ia")({
  head: () =>
    pageHead({
      path: "/agentes-de-ia",
      title: "Agentes de IA — Opriun",
      description:
        "Agentes de IA com missão, integrações e indicador: comercial, financeiro, TI, atendimento, operações e dados, com o humano no controle.",
      ogTitle: "Agentes de IA — Opriun",
      ogDescription:
        "Agentes digitais com papel, integrações e indicador — IA operacional conectada aos sistemas da empresa.",
    }),
  component: AgentesPage,
});

const agents = [
  {
    name: "Ana",
    role: "Comercial · pré-venda",
    mission: "Qualifica o lead, identifica urgência e agenda com o vendedor certo.",
    indicator: "tempo até a primeira resposta",
    integrations: ["CRM", "WhatsApp", "Agenda"],
  },
  {
    name: "Ralf",
    role: "Financeiro · cobrança",
    mission: "Classifica boletos e pagamentos, aponta divergências e prepara a cobrança.",
    indicator: "dias médios de atraso",
    integrations: ["ERP", "Banco", "E-mail"],
  },
  {
    name: "Stive",
    role: "TI · primeiro nível",
    mission: "Resolve chamados simples, consulta a base de conhecimento e encaminha o resto.",
    indicator: "chamados resolvidos sem técnico",
    integrations: ["Help desk", "Teams", "Base de conhecimento"],
  },
  {
    name: "Laura",
    role: "Atendimento ao cliente",
    mission: "Consulta status de pedido, responde dúvidas recorrentes e passa casos sensíveis.",
    indicator: "resolução no primeiro contato",
    integrations: ["WhatsApp", "Zendesk", "ERP"],
  },
  {
    name: "Lana",
    role: "Operações · logística",
    mission: "Cruza pedido, estoque e transporte e avisa sobre risco de atraso.",
    indicator: "entregas no prazo",
    integrations: ["ERP", "WMS", "TMS"],
  },
  {
    name: "Edu",
    role: "Dados · leitura executiva",
    mission:
      "Consolida planilhas, explica variações e sugere o próximo passo em linguagem de negócio.",
    indicator: "horas de análise por mês",
    integrations: ["Planilhas", "BI", "E-mail"],
  },
];

const humanRules = [
  {
    icon: ShieldCheck,
    text: "Regras do que o agente pode e não pode responder, escritas com você.",
  },
  {
    icon: Users,
    text: "Passagem para uma pessoa em casos sensíveis, com o histórico da conversa.",
  },
  {
    icon: FileText,
    text: "Registro de cada conversa e de cada ação nos sistemas.",
  },
  {
    icon: CalendarCheck,
    text: "Revisão semanal das respostas no primeiro mês de operação.",
  },
];

const steps = [
  "Diagnóstico de processos e dados",
  "MVP com um agente prioritário",
  "Integração com os sistemas da empresa",
  "Governança, métricas e evolução contínua",
];

function AgentesPage() {
  return (
    <>
      <section className="glow-top border-border/70 border-b">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <p className="eyebrow">Agentes de IA em operação</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold md:text-5xl">
            Uma vitrine viva do que a IA pode fazer{" "}
            <span className="text-gradient-brand">dentro da empresa</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
            Cada agente tem uma missão, as integrações certas e um indicador. A decisão continua com
            a sua equipe.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#agentes">Conhecer os agentes</a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contato">Conversar com especialista</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {agents.slice(0, 3).map((a) => (
              <div
                key={a.name}
                className="border-border/80 bg-surface-2/60 flex items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5"
              >
                <span className="bg-gradient-brand text-primary-foreground flex size-9 items-center justify-center rounded-full font-display text-sm font-semibold">
                  {a.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-sm">{a.name}</span>
              </div>
            ))}
            <span className="text-muted-foreground font-mono text-xs tracking-wide">
              IA operacional conectada aos casos do negócio
            </span>
          </div>
        </div>
      </section>

      <section id="agentes" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <p className="eyebrow">A equipe de agentes</p>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
          Cada agente tem uma missão, as integrações certas e um indicador
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {agents.map((a) => (
            <article key={a.name} className="card-tech flex h-full flex-col p-8">
              <div className="flex items-center gap-3">
                <span className="bg-gradient-brand text-primary-foreground flex size-11 items-center justify-center rounded-full font-display text-base font-semibold">
                  {a.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="text-brand-orange font-mono text-[0.68rem] tracking-widest uppercase">
                    {a.role}
                  </p>
                  <h3 className="text-lg font-semibold">{a.name}</h3>
                </div>
              </div>

              <p className="text-muted-foreground mt-4 text-sm leading-relaxed">{a.mission}</p>

              <p className="mt-5 text-sm leading-relaxed">
                <span className="text-brand-orange font-semibold">Indicador: </span>
                {a.indicator}.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {a.integrations.map((i) => (
                  <span
                    key={i}
                    className="border-border/80 bg-surface-2/60 text-muted-foreground rounded-full border px-3 py-1 font-mono text-[0.68rem] tracking-wide"
                  >
                    {i}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6">
                <Button asChild size="sm" variant="outline" className="w-full">
                  <Link to="/contato">Saiba mais</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-border/70 bg-surface/40 border-y">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow">Com o humano no controle</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
            O agente faz a parte repetitiva. A decisão continua com a sua equipe.
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {humanRules.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.text} className="card-tech flex items-start gap-4 p-6">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-purple/10 text-brand-purple">
                    <Icon className="size-5" />
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed md:text-base">
                    {r.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow">Como isso vira projeto</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
          Da vitrine para a IA trabalhando de verdade
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl text-sm leading-relaxed md:text-base">
          A demonstração é só a porta de entrada. Em um projeto real, conectamos fontes de dados,
          definimos permissões, criamos fluxos de aprovação e medimos resultado por área da
          operação.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s} className="card-tech p-6">
              <span className="text-gradient-brand font-display text-2xl font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-sm leading-relaxed">{s}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection
        eyebrow="Agentes de IA"
        title="Qual tarefa da sua equipe um agente poderia absorver?"
        text="O diagnóstico aponta onde o agente devolve mais horas e por onde começar."
      />
    </>
  );
}
