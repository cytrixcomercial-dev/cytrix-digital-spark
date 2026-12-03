import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import {
  ArrowRight,
  Target,
  RefreshCw,
  ShieldCheck,
  Database,
  BarChart3,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/CtaSection";
import { AiDataBackground } from "@/components/site/AiDataBackground";

export const Route = createFileRoute("/quem-somos")({
  head: () =>
    pageHead({
      path: "/quem-somos",
      title: "Quem Somos | Opriun Consultoria de Dados e IA",
      description:
        "A Opriun nasceu em Curitiba, em 2023, de uma pergunta: por que empresas investem em ferramentas de dados e continuam a decidir no escuro?",
      ogTitle: "Quem Somos | Opriun",
      ogDescription:
        "Como trabalhamos, que time atende o seu projeto e os dados formais da empresa.",
    }),
  component: QuemSomosPage,
});

const commitments = [
  {
    icon: Target,
    title: "Um indicador por projeto",
    text: "Todo projeto nasce ligado a um número de custo, receita ou tempo, medido antes e depois.",
  },
  {
    icon: RefreshCw,
    title: "Entrega a cada ciclo",
    text: "Ciclos de duas semanas, cada um com algo que a operação já consegue usar.",
  },
  {
    icon: ShieldCheck,
    title: "Governança e LGPD",
    text: "Acesso controlado, registro de uso e documentação entregue ao cliente no fim do projeto.",
  },
];

const squads = [
  {
    icon: Database,
    title: "Engenharia de dados",
    text: "Integrações, rotinas de carga e qualidade dos dados.",
  },
  {
    icon: BarChart3,
    title: "BI e análise",
    text: "Indicadores, painéis e leitura de negócio.",
  },
  {
    icon: Bot,
    title: "IA e automação",
    text: "Agentes, leitura de documentos e fluxos automáticos.",
  },
];

const companyData = [
  { label: "Razão social", value: "Opriun Technologies Ltda" },
  { label: "Nome comercial", value: "Opriun" },
  { label: "CNPJ", value: "50.445.596/0001-01" },
  { label: "Fundação", value: "Abril de 2023" },
  { label: "Sede", value: "Av. Vicente Machado, 520 · Centro · Curitiba, PR" },
  { label: "Atendimento", value: "Todo o Brasil, remoto e presencial" },
];

function QuemSomosPage() {
  return (
    <>
      <AiDataBackground />

      <section className="glow-top border-b border-border/70">
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="eyebrow">Quem somos</p>
          <h1 className="mt-5 max-w-4xl text-4xl leading-[1.08] font-bold md:text-5xl lg:text-6xl">
            Por que tantas empresas investem em dados e continuam a decidir{" "}
            <span className="text-gradient-brand">no escuro</span>?
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
            A Opriun nasceu em Curitiba, em 2023, dessa pergunta. A resposta quase nunca está na
            ferramenta: está na ligação entre os sistemas, os processos e a decisão que precisa ser
            tomada.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/contato">
                Solicitar diagnóstico <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/solucoes">Conhecer nossas soluções</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <AiDataBackground />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">Como trabalhamos</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
            Três compromissos que entram em todo contrato.
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="card-tech flex flex-col gap-4 p-6">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{c.title}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{c.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface/30">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">Squads sob demanda</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
            O time cresce ou diminui conforme a fase do projeto.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {squads.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="card-tech flex flex-col gap-4 p-6">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-brand-purple/10 text-brand-purple">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{s.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <AiDataBackground />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">Dados da empresa</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
            Para quem gosta de conferir.
          </h2>
          <div className="card-tech mt-12 overflow-hidden">
            <dl className="divide-y divide-border/70">
              {companyData.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] sm:items-baseline sm:gap-6"
                >
                  <dt className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-foreground text-base font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
