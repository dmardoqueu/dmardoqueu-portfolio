import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPosts } from "@/lib/content";
import { Reveal } from "@/components/effects/reveal";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artigos técnicos sobre React, Next.js, Node.js, arquitetura de software e a interseção entre design e engenharia.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-28 pt-36 lg:px-12">
      <Reveal>
        <p className="mono-label mb-6 text-accent">Blog — {posts.length} artigos</p>
        <h1 className="display max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
          Escrever é <em>depurar</em> o pensamento
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-muted">
          Notas técnicas sobre o que estou construindo e aprendendo — arquitetura, React,
          Node.js e o espaço entre design e engenharia.
        </p>
      </Reveal>

      <div className="mt-20">
        {posts.length === 0 ? (
          <Reveal>
            <p className="rounded-xl border border-line bg-raised p-10 text-center text-sm text-muted">
              Primeiros artigos chegando em breve.
            </p>
          </Reveal>
        ) : (
          <ul>
            {posts.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={i * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-3 border-t border-line py-9 transition-colors sm:grid-cols-[160px_1fr_auto] sm:gap-8"
                >
                  <p className="font-mono text-[0.7rem] tracking-wider text-subtle">
                    {formatDate(post.date).toUpperCase()}
                    <span className="mt-1.5 block">{post.readingTime} MIN</span>
                  </p>
                  <div>
                    <h2 className="display text-2xl transition-colors group-hover:text-accent sm:text-3xl">
                      {post.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                      {post.description}
                    </p>
                    <p className="mt-4 font-mono text-[0.65rem] tracking-wider text-subtle">
                      {post.tags.map((t) => `#${t}`).join("  ")}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="hidden text-subtle transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent sm:block"
                    aria-hidden
                  />
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
