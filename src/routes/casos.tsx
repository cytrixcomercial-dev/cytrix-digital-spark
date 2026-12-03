import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock, Layers, Plug, Target } from "lucide-react";
import { pageHead } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CtaSection } from "@/components/site/CtaSection";
import { AiDataBackground } from "@/components/site/AiDataBackground";

export const Route = createFileRoute("/casos")({
  head: () =>
    pageHead({
      path: "/casos",
      title: "Casos ilustrativos de dados e IA | OPRIUN",
      description:
        "Três exemplos ilustrativos de projetos de dados, painéis e agentes de IA: situação, trabalho, prazo e indicador medido.",
      ogTitle: "Casos ilustrativos | OPRIUN",
      ogDescription:
        "Como um projeto de dados é descrito: situação inicial, o que foi feito, prazo e o indicador medido antes e depois.",
    }),
  component: CasosPage,
});

type Metric = { label: string; before: string; after: string };

type CaseStudy = {
  sector: string;
  title: string;
  front: string;
  duration: string;
  systems: string;
  situation: string;
  done: string;
  received: string;
  metrics: Metric[];
};

const cases: CaseStudy[] = [
  {
    sector: "Distribuidora de autopeças · 80 funcionários · Paraná",
    title: "Fechamento do mês caiu de 6 dias para 1 dia",
    front: "Dados e painéis",
    duration: "8 semanas",
    systems: "ERP, CRM, planilha de metas",
    situation:
      "Duas pessoas do financeiro passavam a primeira semana do mês no cruzamento do ERP com a planilha de metas. Comercial e financeiro chegavam à reunião com faturamentos diferentes.",
    done: "Integração das três fontes em uma base única, regra de cálculo de meta definida com a diretoria e painel por vendedor, regional e linha de produto.",
    received:
      "Painel atualizado toda manhã, alerta de regional abaixo da tendência e treinamento de 2 horas para os gerentes.",
    metrics: [
      { label: "Dias para fechar o mês", before: "6", after: "1" },
      { label: "Versões do faturamento na reunião", before: "2", after: "1" },
      { label: "Horas por mês em planilha", before: "96", after: "8" },
    ],
  },
  {
    sector: "Rede de clínicas · 4 unidades · Santa Catarina",
    title: "Primeira resposta no WhatsApp caiu de 2 horas para 1 minuto",
    front: "Agentes de IA",
    duration: "6 semanas",
    systems: "WhatsApp, agenda médica, CRM",
    situation:
      "Três recepcionistas dividiam o WhatsApp com o atendimento presencial. Fora do horário, as mensagens ficavam para o dia seguinte e parte dos pacientes marcava em outra clínica.",
    done: "Agente de atendimento ligado à agenda: responde dúvidas de convênio e preparo, oferece horários e confirma consultas. Casos clínicos passam direto para a equipe.",
    received:
      "Painel de conversas por motivo, fila de casos sensíveis e relatório semanal de horários perdidos.",
    metrics: [
      { label: "Tempo da primeira resposta", before: "2 h", after: "1 min" },
      { label: "Conversas resolvidas sem atendente", before: "0%", after: "62%" },
      { label: "Agendamentos fora do horário comercial", before: "0", after: "140 por mês" },
    ],
  },
  {
    sector: "Indústria de embalagens · 150 funcionários · São Paulo",
    title: "1.200 documentos por mês lidos por IA, sem digitação",
    front: "Integração e automação",
    duration: "10 semanas",
    systems: "e-mail, ERP, pasta de rede",
    situation:
      "Pedidos de clientes e notas de fornecedores chegavam por e-mail em PDF e eram digitados no ERP. Erros de digitação geravam retrabalho no faturamento.",
    done: "Leitura automática dos documentos, conferência com cadastro de clientes e produtos e lançamento no ERP. Divergências vão para uma fila de revisão humana.",
    received:
      "Fila de exceções, registro de cada documento lido e painel de volume por cliente e fornecedor.",
    metrics: [
      { label: "Documentos digitados à mão", before: "1.200 por mês", after: "95 por mês" },
      { label: "Tempo entre pedido e lançamento", before: "1 dia útil", after: "15 min" },
      { label: "Pessoas dedicadas à digitação", before: "2", after: "0, realocadas" },
    ],
  },
];

function IllustrativeBadge() {
  return (
    <span className="border-brand-orange/40 bg-brand-orange/10 text-brand-orange inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.62rem] tracking-widest uppercase">
      Exemplo ilustrativo
    </span>
  );
}

function CaseCard({ item }: { item: CaseStudy }) {
  return (
    <article className="card-tech mt-8 p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
          {item.sector}
        </p>
        <IllustrativeBadge />
      </div>

      <h2 className="mt-4 text-2xl font-bold md:text-3xl">{item.title}</h2>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="border-border/70 bg-surface-2/60 rounded-lg border px-4 py-3">
          <p className="text-muted-foreground flex items-center gap-2 font-mono text-[0.62rem] tracking-widest uppercase">
            <Layers className="size-3.5" /> Frente
          </p>
          <p className="mt-1 text-sm font-medium">{item.front}</p>
        </div>
        <div className="border-border/70 bg-surface-2/60 rounded-lg border px-4 py-3">
          <p className="text-muted-foreground flex items-center gap-2 font-mono text-[0.62rem] tracking-widest uppercase">
            <Clock className="size-3.5" /> Prazo
          </p>
          <p className="mt-1 text-sm font-medium">{item.duration}</p>
        </div>
        <div className="border-border/70 bg-surface-2/60 rounded-lg border px-4 py-3">
          <p className="text-muted-foreground flex items-center gap-2 font-mono text-[0.62rem] tracking-widest uppercase">
            <Plug className="size-3.5" /> Sistemas
          </p>
          <p className="mt-1 text-sm font-medium">{item.systems}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <div>
          <p className="text-brand-orange font-mono text-[0.62rem] tracking-widest uppercase">
            Situação inicial
          </p>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.situation}</p>
        </div>
        <div>
          <p className="text-brand-orange font-mono text-[0.62rem] tracking-widest uppercase">
            O que foi feito
          </p>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.done}</p>
        </div>
        <div>
          <p className="text-brand-orange font-mono text-[0.62rem] tracking-widest uppercase">
            O que a equipe recebeu
          </p>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.received}</p>
        </div>
      </div>

      <div className="mt-7 overflow-hidden rounded-lg border border-border/70">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-surface-2/60 text-muted-foreground font-mono text-[0.62rem] tracking-widest uppercase">
              <th className="px-4 py-3 font-medium">Indicador</th>
              <th className="px-4 py-3 font-medium">Antes</th>
              <th className="px-4 py-3 font-medium">Depois</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {item.metrics.map((m) => (
              <tr key={m.label}>
                <td className="px-4 py-3">{m.label}</td>
                <td className="text-muted-foreground px-4 py-3">{m.before}</td>
                <td className="text-brand-orange px-4 py-3 font-semibold">{m.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function CasosPage() {
  return (
    <>
      <AiDataBackground />

      <section className="glow-top border-b border-border/70">
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-24">
          <p className="eyebrow">Casos</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold md:text-5xl">
            Situação, o que foi feito, prazo e{" "}
            <span className="text-gradient-brand">resultado medido</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
            Cada caso mostra o antes e o depois com o mesmo indicador.
          </p>

          <div className="border-brand-orange/40 bg-brand-orange/5 mt-9 max-w-2xl rounded-lg border p-5">
            <div className="flex items-start gap-3">
              <Target className="text-brand-orange mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-semibold">Os três casos desta página são ilustrativos</p>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Setores, números e resultados são fictícios e servem para mostrar o formato do
                  trabalho e o tipo de indicador que medimos. Não são clientes reais da Opriun.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        {cases.map((item) => (
          <CaseCard key={item.title} item={item} />
        ))}

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/contato">
              Falar com um especialista <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/metodo">Ver a metodologia</Link>
          </Button>
        </div>
      </section>

      <CtaSection
        eyebrow="Casos"
        title="Qual seria o caso da sua empresa?"
        text="O diagnóstico mostra o indicador que mais muda e o prazo para chegar lá."
      />
    </>
  );
}
