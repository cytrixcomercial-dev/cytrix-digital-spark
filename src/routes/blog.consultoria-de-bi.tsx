import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { BlogArticle } from "@/components/site/BlogArticle";
import { findPost } from "@/lib/blog-posts";

const post = findPost("consultoria-de-bi");

export const Route = createFileRoute("/blog/consultoria-de-bi")({
  head: () =>
    pageHead({
      path: "/blog/consultoria-de-bi",
      title: "O que faz uma consultoria de BI | OPRIUN",
      description:
        "Os quatro entregáveis de um projeto de BI, os sinais de que a empresa está pronta e o que perguntar antes de contratar.",
      ogTitle: "O que faz uma consultoria de BI | OPRIUN",
      ogDescription:
        "Indicadores definidos, fontes integradas, painéis por nível de decisão e rotina de uso: o que um projeto de BI entrega.",
      ogType: "article",
    }),
  component: ConsultoriaBiPage,
});

function ConsultoriaBiPage() {
  if (!post) return null;
  return <BlogArticle post={post} />;
}
