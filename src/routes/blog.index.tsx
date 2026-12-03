import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { pageHead } from "@/lib/seo";
import { CtaSection } from "@/components/site/CtaSection";
import { AiDataBackground } from "@/components/site/AiDataBackground";
import { BLOG_POSTS } from "@/lib/blog-posts";

const POST_LINKS: Record<
  string,
  "/blog/consultoria-de-bi" | "/blog/fechamento-do-mes-em-planilha"
> = {
  "consultoria-de-bi": "/blog/consultoria-de-bi",
  "fechamento-do-mes-em-planilha": "/blog/fechamento-do-mes-em-planilha",
};

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      path: "/blog",
      title: "Blog | Opriun Consultoria de Dados e IA",
      description:
        "Artigos da Opriun sobre Business Intelligence, fechamento de dados, qualidade de informação e agentes de IA para empresas.",
      ogTitle: "Blog | Opriun",
      ogDescription:
        "Dados e IA em linguagem de gestor: respostas diretas para as perguntas de quem decide.",
    }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  return (
    <>
      <AiDataBackground />

      <section className="glow-top border-b border-border/70">
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-24">
          <p className="eyebrow">Blog</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold md:text-5xl">
            Dados e IA em <span className="text-gradient-brand">linguagem de gestor</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
            Respostas diretas para as perguntas que aparecem antes de contratar um projeto de dados.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="card-tech flex h-full flex-col p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-brand-orange/10 text-brand-orange rounded-full px-3 py-1 font-mono text-[0.68rem] tracking-widest uppercase">
                  {post.category}
                </span>
                <span className="text-muted-foreground flex items-center gap-1.5 font-mono text-xs">
                  <Clock className="size-3.5" />
                  {post.readingMinutes} min
                </span>
              </div>

              <h2 className="mt-5 text-xl font-semibold leading-snug md:text-2xl">
                {post.title}
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed md:text-base">
                {post.excerpt}
              </p>

              <div className="mt-auto pt-6">
                <Link
                  to={POST_LINKS[post.slug] ?? "/blog"}
                  className="text-brand-orange inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-brand-orange/80"
                >
                  Ler o artigo <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaSection
        eyebrow="Fale com a Opriun"
        title="Quer conversar sobre um desses temas com quem faz?"
        text="Conte o que está travando a decisão na sua operação e receba um diagnóstico com prioridades e prazo."
      />
    </>
  );
}
