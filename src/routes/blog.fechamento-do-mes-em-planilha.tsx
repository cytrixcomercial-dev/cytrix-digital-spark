import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { BlogArticle } from "@/components/site/BlogArticle";
import { findPost } from "@/lib/blog-posts";

const post = findPost("fechamento-do-mes-em-planilha");

export const Route = createFileRoute("/blog/fechamento-do-mes-em-planilha")({
  head: () =>
    pageHead({
      path: "/blog/fechamento-do-mes-em-planilha",
      title: "Fechamento do mês em planilha | OPRIUN",
      description:
        "Cinco sinais de que a planilha passou do limite na hora de fechar o mês e o que fazer primeiro.",
      ogTitle: "Fechamento do mês em planilha | OPRIUN",
      ogDescription:
        "Quando a planilha deixa de ajudar e passa a atrasar a decisão — e por onde começar para sair dela.",
      ogType: "article",
    }),
  component: FechamentoPlanilhaPage,
});

function FechamentoPlanilhaPage() {
  if (!post) return null;
  return <BlogArticle post={post} />;
}
