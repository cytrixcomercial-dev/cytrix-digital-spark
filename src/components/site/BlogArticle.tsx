import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/site/CtaSection";
import { AiDataBackground } from "@/components/site/AiDataBackground";
import type { BlogBlock, BlogPost } from "@/lib/blog-posts";

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "paragraphs") {
    return (
      <div className="mt-5 space-y-4">
        {block.items.map((text) => (
          <p key={text} className="text-muted-foreground text-base leading-relaxed">
            {text}
          </p>
        ))}
      </div>
    );
  }

  if (block.type === "numbered") {
    return (
      <ol className="mt-6 space-y-5">
        {block.items.map((item, i) => (
          <li key={item.title} className="card-tech flex gap-4 p-6">
            <span className="text-gradient-brand font-display text-2xl leading-none font-bold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed md:text-base">
                {item.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (block.type === "bullets") {
    return (
      <ul className="mt-6 space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="text-brand-orange mt-1 size-4 shrink-0" />
            <span className="text-foreground text-base leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {block.items.map((item) => (
        <div key={item.q} className="card-tech p-6">
          <p className="text-foreground font-semibold">{item.q}</p>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed md:text-base">
            {item.a}
          </p>
        </div>
      ))}
    </div>
  );
}

export function BlogArticle({ post }: { post: BlogPost }) {
  return (
    <>
      <AiDataBackground />

      <section className="glow-top border-b border-border/70">
        <div className="relative mx-auto max-w-3xl px-5 py-16 md:py-20">
          <Link
            to="/blog"
            className="text-muted-foreground inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase transition-colors hover:text-brand-orange"
          >
            <ArrowLeft className="size-3.5" /> Blog
          </Link>

          <p className="eyebrow mt-8">{post.category}</p>
          <h1 className="mt-4 text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="text-muted-foreground mt-5 flex items-center gap-2 font-mono text-xs tracking-wide">
            Opriun
            <span className="text-border">·</span>
            <Clock className="size-3.5" /> leitura de {post.readingMinutes} minutos
          </p>

          <div className="mt-8 space-y-4">
            {post.intro.map((text) => (
              <p key={text} className="text-foreground text-base leading-relaxed md:text-lg">
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 py-16">
        {post.sections.map((section, i) => (
          <section key={section.heading ?? `bloco-${i}`} className={i > 0 ? "mt-14" : ""}>
            {section.heading && (
              <h2 className="text-2xl font-bold md:text-3xl">{section.heading}</h2>
            )}
            {section.blocks.map((block, j) => (
              <Block key={`${i}-${j}`} block={block} />
            ))}
          </section>
        ))}

        <div className="mt-14 border-t border-border/70 pt-8">
          <Button asChild size="lg">
            <Link to="/contato">
              Agendar diagnóstico <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </article>

      <CtaSection
        eyebrow="Próximo passo"
        title="O diagnóstico mostra onde esses princípios mudam o seu resultado"
        text="Mapeamos fontes, decisões críticas e oportunidades em ordem de retorno, com prazo e responsável."
      />
    </>
  );
}
