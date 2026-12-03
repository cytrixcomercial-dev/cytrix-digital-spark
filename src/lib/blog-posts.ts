/**
 * Artigos do blog. Conteúdo editorial próprio, sem dados de clientes.
 * Browser-safe: sem imports de servidor.
 */

export type BlogBlock =
  | { type: "paragraphs"; items: string[] }
  | { type: "numbered"; items: { title: string; text: string }[] }
  | { type: "bullets"; items: string[] }
  | { type: "qa"; items: { q: string; a: string }[] };

export type BlogSection = { heading?: string; blocks: BlogBlock[] };

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readingMinutes: number;
  publishedAt: string;
  intro: string[];
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "consultoria-de-bi",
    category: "Business Intelligence",
    title: "O que faz uma consultoria de BI e quando ela vale a pena",
    excerpt:
      "Os quatro entregáveis que importam, os sinais de que a empresa está pronta e o que perguntar antes de contratar.",
    readingMinutes: 6,
    publishedAt: "2026-11-18",
    intro: [
      "Business Intelligence, ou BI, é o conjunto de processos e ferramentas que junta os dados da empresa e os transforma em indicadores para decidir. Na prática, é o que separa a diretoria que discute o número da diretoria que discute o que fazer com ele.",
      "Uma consultoria de BI não vende uma ferramenta. Ela organiza o caminho entre o dado bruto, espalhado em sistemas e planilhas, e a decisão que precisa ser tomada toda semana.",
    ],
    sections: [
      {
        heading: "Os quatro entregáveis que importam",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Indicadores definidos",
                text: "Antes de qualquer painel, a consultoria fecha com a diretoria quais números importam e como cada um é calculado. Só isso já resolve boa parte das discussões entre áreas.",
              },
              {
                title: "Fontes integradas",
                text: "O ERP, o CRM e as planilhas passam a alimentar uma base única, atualizada sem ninguém copiar e colar.",
              },
              {
                title: "Painéis por nível de decisão",
                text: "A diretoria vê tendência e desvio. O gerente vê a equipe. O vendedor vê a própria meta. Cada um recebe o que precisa para agir.",
              },
              {
                title: "Rotina de uso",
                text: "Painel que ninguém abre não muda nada. Um bom projeto termina com a reunião semanal já com os números novos em uso.",
              },
            ],
          },
        ],
      },
      {
        heading: "Sinais de que a empresa está pronta",
        blocks: [
          {
            type: "bullets",
            items: [
              "Alguém passa dias por mês na montagem de relatório para a diretoria.",
              "Duas áreas chegam à mesma reunião com números diferentes.",
              "A empresa já tem ERP ou CRM, mas as decisões ainda saem da planilha.",
              "O dono só descobre o problema do mês quando o mês já acabou.",
            ],
          },
          {
            type: "paragraphs",
            items: [
              "Se dois desses sinais aparecem com frequência, o custo de não ter BI já é maior do que o custo de um projeto bem desenhado.",
            ],
          },
        ],
      },
      {
        heading: "O que perguntar antes de contratar",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Qual indicador vai mudar e em quanto tempo?",
                a: "Projeto sem indicador vira projeto sem fim.",
              },
              {
                q: "O que eu recebo nas primeiras duas semanas?",
                a: "Entrega em ciclos curtos mostra cedo se o caminho está certo.",
              },
              {
                q: "Quem mantém depois que a consultoria sair?",
                a: "Documentação e treino do time interno fazem parte do escopo, não de um contrato extra.",
              },
              {
                q: "Preciso trocar meus sistemas?",
                a: "Na maioria dos casos, não. O trabalho é ligar o que existe.",
              },
            ],
          },
        ],
      },
      {
        heading: "Por onde começar",
        blocks: [
          {
            type: "paragraphs",
            items: [
              "O primeiro passo é um diagnóstico: mapear as fontes, entender as decisões críticas e listar as oportunidades em ordem de retorno. Com esse mapa na mão, a empresa decide com segurança se faz o projeto inteiro, só uma parte ou nada.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "fechamento-do-mes-em-planilha",
    category: "Gestão",
    title: "Fechamento do mês em planilha: 5 sinais de que a operação passou do limite",
    excerpt:
      "Quando a planilha deixa de ajudar e passa a atrasar a decisão, e o que fazer primeiro.",
    readingMinutes: 5,
    publishedAt: "2026-12-02",
    intro: [
      "A planilha é a ferramenta que fez muita empresa crescer. Ela é rápida, flexível e todo mundo sabe usar. O problema aparece quando a empresa cresce e a planilha continua no centro do fechamento e passa a segurar decisões que já não cabem nela.",
      "Estes são os cinco sinais mais comuns de que esse limite chegou.",
    ],
    sections: [
      {
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "O fechamento depende de uma pessoa",
                text: "Se só uma pessoa sabe montar o relatório do mês, a empresa tem um ponto único de falha. Férias, doença ou saída dessa pessoa param a reunião de resultado.",
              },
              {
                title: "O número muda depois da reunião",
                text: "Fórmula quebrada, linha esquecida, aba desatualizada. Quando o faturamento apresentado na segunda-feira é corrigido na quarta, a confiança no número cai e a discussão volta para a origem do dado.",
              },
              {
                title: "Ninguém sabe qual é a versão certa",
                text: "“Fechamento_final_v3_revisado.xlsx” circula por e-mail junto com a versão 4. Cada área trabalha com a sua cópia e a reunião começa com a pergunta errada: de onde saiu esse número?",
              },
              {
                title: "O problema só aparece no fim do mês",
                text: "Com a planilha, o resultado é visto quando o mês termina. Uma regional abaixo da tendência na segunda semana só vira assunto quando não há mais tempo para reagir.",
              },
              {
                title: "A equipe gasta mais tempo para montar do que para analisar",
                text: "Quando a semana de fechamento é usada para copiar, colar e conferir, sobra pouco tempo para a parte que gera valor: entender por que o número mudou e o que fazer a respeito.",
              },
            ],
          },
        ],
      },
      {
        heading: "O que fazer primeiro",
        blocks: [
          {
            type: "paragraphs",
            items: ["Não comece pela ferramenta. Comece por três perguntas:"],
          },
          {
            type: "bullets",
            items: [
              "Quais são os cinco números que a diretoria olha todo mês?",
              "De quais sistemas cada um desses números sai?",
              "Quanto tempo a equipe gasta para montá-los?",
            ],
          },
          {
            type: "paragraphs",
            items: [
              "Com essas respostas, fica claro o que dá para automatizar, o que precisa de regra de cálculo definida e o que pode continuar na planilha sem prejuízo. A planilha não precisa sumir. Ela só precisa sair do caminho crítico da decisão.",
              "Se quiser fazer esse levantamento com apoio, o diagnóstico de duas semanas da Opriun parte exatamente dessas perguntas.",
            ],
          },
        ],
      },
    ],
  },
];

export function findPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
