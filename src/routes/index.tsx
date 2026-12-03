import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import {
  GitBranch,
  LineChart,
  ShieldCheck,
  Workflow,
  ArrowRight,
  Headset,
  Network,
  Target,
  FileSearch,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/CtaSection";
import { AiDataBackground } from "@/components/site/AiDataBackground";
import heroSlide1 from "@/assets/hero-slide-1-office.jpg";
import heroSlide2 from "@/assets/hero-slide-2-ia.jpg";
import heroSlide3 from "@/assets/hero-slide-3-bi.jpg";
import heroSlide4 from "@/assets/hero-slide-4-dados.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "Opriun — Dados e IA para sua operação",
      description: "A Opriun estrutura dados, automatiza processos e aplica IA para tornar a operação da sua empresa mais produtiva e escalável.",
      ogTitle: "Opriun — Dados e IA para sua operação",
      ogDescription: "Engenharia de dados, analytics, governança e agentes de IA sob medida.",
    }),
  component: Index,
});

const pains = [
  "Relatórios feitos manualmente em planilhas",
  "Indicadores divergentes entre áreas",
  "Sistemas que não conversam entre si",
  "Falta de visibilidade sobre os dados",
  "Retrabalho e processos repetitivos",
  "Dificuldade para escalar a operação",
];

const solutions = [
  {
    icon: Headset,
    title: "Agentes Autônomos para Experiência do Cliente",
    text: "Atendimento omnichannel com IA contextual. Nossos agentes gerenciam chamados, classificam prioridades e interagem via WhatsApp com linguagem natural e empática, garantindo suporte contínuo e qualificado 24 horas por dia.",
  },
  {
    icon: Workflow,
    title: "Orquestração Inteligente de Workflows",
    text: "Elimine tarefas manuais e repetitivas. Projetamos fluxos de automação complexos com ferramentas de ponta (n8n e iPaaS), conectando dados, sistemas e equipes para que sua operação rode com máxima eficiência e mínima intervenção humana.",
  },
  {
    icon: Network,
    title: "Camada Unificadora de Dados e Sistemas Legados",
    text: "Quebre barreiras entre ERPs, CRMs, bancos de dados e APIs. Criamos uma infraestrutura de integração robusta que centraliza suas fontes de informação, permitindo que todos os departamentos operem a partir de uma base única e confiável.",
  },
  {
    icon: LineChart,
    title: "Painéis Estratégicos com Forecasting Preditivo",
    text: "Vá além da visualização estática. Desenvolvemos dashboards interativos alimentados por modelos de IA que monitoram indicadores em tempo real, detectam anomalias e geram previsões operacionais precisas para antecipar cenários.",
  },
  {
    icon: Target,
    title: "Qualificação Inteligente de Leads e Oportunidades",
    text: "Maximize seu funil comercial. Implementamos agentes de IA que analisam perfis de clientes, pontuam leads com base em comportamento histórico e sugerem rotas de abordagem personalizadas, acelerando o ciclo de vendas com dados concretos.",
  },
  {
    icon: FileSearch,
    title: "Extração Cognitiva e Processamento de Documentos",
    text: "Converta dados não estruturados em ativos estratégicos. Utilizamos visão computacional e NLP (Processamento de Linguagem Natural) para extrair informações de contratos, notas fiscais e formulários com alto grau de precisão e governança.",
  },
];

const metrics = [
  { label: "Pipelines ativos", value: "120+" },
  { label: "Redução de retrabalho", value: "+37%" },
  { label: "Disponibilidade", value: "99.8%" },
  { label: "Monitoramento", value: "24/7" },
];

const homeCases = [
  {
    sector: "Distribuidora · 80 funcionários",
    value: "6 dias → 1 dia",
    text: "para fechar o mês, com ERP, CRM e planilha de metas integrados.",
  },
  {
    sector: "Rede de clínicas · 4 unidades",
    value: "2 h → 1 min",
    text: "na primeira resposta do WhatsApp, com agente de agendamento e triagem.",
  },
  {
    sector: "Indústria de embalagens",
    value: "1.200 docs/mês",
    text: "lidos por IA, sem digitação manual de notas e pedidos.",
  },
];

const diagnostic = [
  {
    label: "Duração",
    value: "2 semanas, com 2 entrevistas de 1 hora.",
  },
  {
    label: "Você entrega",
    value: "Acesso de leitura aos sistemas e às planilhas que alimentam as decisões.",
  },
  {
    label: "Você recebe",
    value:
      "Mapa das fontes, riscos e as 5 oportunidades em ordem de retorno, com prazo estimado.",
  },
  {
    label: "Investimento",
    value: "Sem custo para empresas a partir de 30 funcionários.",
  },
];

const testimonials = [
  {
    name: "Ana Caroline",
    segment: "Saúde",
    theme: "Automatização de processos",
    text: "Rotinas de faturamento que tomavam dias da equipe passaram a rodar sozinhas. Hoje o time se dedica ao paciente, não à planilha.",
  },
  {
    name: "Ricardo",
    segment: "Varejo",
    theme: "Dashboards inteligentes",
    text: "Vendas, estoque e margem por loja em um só painel, atualizado todo dia. As reuniões de resultado ficaram mais curtas e objetivas.",
  },
  {
    name: "Mariana",
    segment: "Indústria",
    theme: "Governança de dados",
    text: "Cada indicador passou a ter dono, definição e origem clara. Acabaram as discussões sobre qual número estava certo.",
  },
  {
    name: "Felipe",
    segment: "Logística",
    theme: "Consultoria de Dados e IA",
    text: "A consultoria mapeou nossas prioridades e colocou um agente de IA para acompanhar entregas. Ganhamos previsibilidade na operação.",
  },
];

const homeFaqs = [
  {
    q: "Preciso trocar meus sistemas?",
    a: "Não. Trabalhamos com o ERP, o CRM e as planilhas que você já usa.",
  },
  {
    q: "Quanto tempo até o primeiro painel?",
    a: "Depende do número de fontes e da qualidade dos dados. O prazo sai no diagnóstico, por escrito.",
  },
  {
    q: "Os agentes de IA respondem sozinhos ao cliente?",
    a: "Só no que for definido com você. Casos sensíveis passam para uma pessoa, com o contexto da conversa.",
  },
  {
    q: "Como fica a LGPD?",
    a: "Cada projeto define acesso, registro de uso e retenção dos dados, com documentação entregue ao cliente.",
  },
];

const heroSlides = [
  {
    src: heroSlide1,
    alt: "Equipe da Opriun trabalhando em escritório com painéis de dados e dashboards",
  },
  {
    src: heroSlide2,
    alt: "Agentes autônomos de IA e redes neurais conectados em um ecossistema digital",
  },
  {
    src: heroSlide3,
    alt: "Dashboards de Business Intelligence com indicadores e análises preditivas",
  },
  {
    src: heroSlide4,
    alt: "Engenharia de dados com pipelines, nuvem e infraestrutura de dados",
  },
];

function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goPrev = () => setActive((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () => setActive((prev) => (prev + 1) % heroSlides.length);

  return (
    <div className="hero-carousel absolute inset-0 -z-10">
      {heroSlides.map((slide, idx) => (
        <div
          key={slide.alt}
          className={`hero-carousel-slide absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            width={1920}
            height={1080}
            className="hero-banner-img h-full w-full object-cover"
            loading={idx === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}
      <div className="from-background via-background/85 to-background/40 absolute inset-0 bg-gradient-to-r" />
      <div className="from-background absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
      <div className="hero-banner-sweep pointer-events-none absolute inset-0" />

      <button
        type="button"
        onClick={goPrev}
        aria-label="Imagem anterior"
        className="absolute top-1/2 left-4 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 p-2 text-white/80 backdrop-blur-sm transition hover:bg-black/50 hover:text-white"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Próxima imagem"
        className="absolute top-1/2 right-4 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 p-2 text-white/80 backdrop-blur-sm transition hover:bg-black/50 hover:text-white"
      >
        <ChevronRight className="size-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Ir para imagem ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === active ? "w-8 bg-brand-orange" : "w-4 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <>
      <AiDataBackground />
      <section className="glow-top border-border/70 relative isolate overflow-hidden border-b">
        <HeroCarousel />
        <div className="mx-auto max-w-6xl px-5 py-24 md:py-36">
          <div className="max-w-2xl">
          <p className="eyebrow">CONSULTORIA</p>
            <h1 className="mt-5 text-4xl leading-[1.08] font-bold md:text-5xl lg:text-6xl">
              Curadoria de Dados e IA aplicados à <span className="text-gradient-logo">operação</span> do seu
              negócio
            </h1>
            <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed md:text-lg">
              Na Opriun, potencializamos negócios por meio da automação inteligente de
              fluxos, da unificação de ecossistemas digitais e da implementação de agentes autônomos
              de IA. O resultado? Operações mais ágeis, insights mais precisos e um crescimento
              verdadeiramente escalável. Solicite agora um diagnóstico gratuito de IA.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/contato">Solicitar diagnóstico de dados</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/equipe-de-dados">Conheça nossa equipe</Link>
              </Button>
            </div>

            <p className="text-muted-foreground mt-12 font-mono text-[0.6rem] tracking-widest uppercase">
              Exemplo ilustrativo
            </p>
            <dl className="mt-3 grid max-w-2xl grid-cols-4 gap-x-4 gap-y-5 sm:gap-x-6">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col justify-end">
                  <dt className="text-muted-foreground font-mono text-[0.65rem] tracking-widest uppercase sm:text-[0.7rem]">
                    {m.label}
                  </dt>
                  <dd className="font-display mt-1 text-lg font-bold sm:text-xl">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">
          Sua operação ainda depende de processos manuais?
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed">
          A tecnologia deve servir ao negócio. Se sua equipe passa mais tempo organizando planilhas
          do que gerando valor, os dados mudam o jogo.
        </p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((p) => (
            <li key={p} className="card-tech flex items-start gap-3 p-6">
              <GitBranch className="text-brand-purple mt-0.5 size-5 shrink-0" />
              <span className="text-sm leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-border/70 bg-surface/30 border-y">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">SOLUÇÕES ORQUESTRADAS</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">
              Direcionamos IA & Dados para áreas que geram impacto real nos negócios.
            </h2>
            <Button asChild variant="outline">
              <Link to="/metodo">Conheça nosso método</Link>
            </Button>
          </div>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed">
            Projetamos arquiteturas personalizadas, com governança rigorosa, que desbloqueiam
            entraves reais do cotidiano operacional da sua empresa.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <article key={s.title} className="card-tech flex h-full flex-col p-8">
                <s.icon className="text-brand-orange size-6" />
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{s.text}</p>
                <Link
                  to="/solucoes"
                  className="text-brand-orange mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium"
                >
                  Saiba mais <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow">Casos</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold md:text-4xl">
          O que mudou na operação de quem já passou pelo diagnóstico.
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl text-sm leading-relaxed md:text-base">
          Os três exemplos abaixo são ilustrativos: setores e números fictícios que mostram o formato
          do trabalho.{" "}
          <Link to="/casos" className="text-brand-orange font-medium">
            Ver a página de casos
          </Link>
          .
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {homeCases.map((c) => (
            <article key={c.sector} className="card-tech flex h-full flex-col p-8">
              <span className="border-brand-orange/40 bg-brand-orange/10 text-brand-orange inline-flex w-fit items-center rounded-full border px-3 py-1 font-mono text-[0.62rem] tracking-widest uppercase">
                Caso ilustrativo
              </span>
              <p className="text-muted-foreground mt-5 font-mono text-xs tracking-widest uppercase">
                {c.sector}
              </p>
              <p className="text-gradient-brand font-display mt-3 text-2xl font-bold md:text-3xl">
                {c.value}
              </p>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{c.text}</p>
              <Link
                to="/casos"
                className="text-brand-orange mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium"
              >
                Ler o caso <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Governança em primeiro lugar",
              text: "Segurança, rastreabilidade e conformidade com LGPD em cada camada da arquitetura.",
            },
            {
              icon: Workflow,
              title: "Entrega em ciclos curtos",
              text: "Valor em semanas, não em anos. Cada sprint entrega algo utilizável pela operação.",
            },
            {
              icon: LineChart,
              title: "Foco em indicador de negócio",
              text: "Todo projeto nasce ligado a uma métrica de custo, receita ou produtividade.",
            },
          ].map((i) => (
            <div key={i.title}>
              <i.icon className="text-brand-orange size-6" />
              <h3 className="mt-4 text-lg font-semibold">{i.title}</h3>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{i.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-border/70 bg-surface/30 border-y">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow">Por onde começar</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
            Diagnóstico de Dados e IA
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed">
            Um mapa claro da sua operação de dados, mesmo que você não siga com a implementação
            conosco.
          </p>

          <div className="card-tech mt-12 overflow-hidden">
            <dl className="divide-y divide-border/70">
              {diagnostic.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] sm:items-baseline sm:gap-6"
                >
                  <dt className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-foreground text-base font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow">Prova social</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">O que dizem nossos clientes</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="card-tech flex flex-col p-6">
              <div className="flex gap-1" aria-label="5 de 5 estrelas" role="img">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="text-brand-orange size-4 fill-current" />
                ))}
              </div>
              <p className="text-brand-orange mt-4 font-mono text-xs tracking-[0.14em] uppercase">
                {t.theme}
              </p>
              <blockquote className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">
                “{t.text}”
              </blockquote>
              <figcaption className="border-border/70 mt-6 border-t pt-4">
                <p className="text-foreground font-semibold">{t.name}</p>
                <p className="text-muted-foreground text-sm">{t.segment}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow">Perguntas frequentes</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">Antes de agendar</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {homeFaqs.map((f) => (
            <div key={f.q} className="card-tech p-6">
              <p className="text-foreground font-semibold">{f.q}</p>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
