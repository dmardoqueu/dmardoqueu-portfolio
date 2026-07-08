import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts } from "@/lib/content";
import { site } from "@/config/site";
import { Reveal } from "@/components/effects/reveal";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPosts(true).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      type: "article",
      publishedTime: post.meta.date,
      authors: [site.fullName],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.meta.title,
    description: post.meta.description,
    datePublished: post.meta.date,
    author: { "@type": "Person", name: site.fullName, url: site.url },
    url: `${site.url}/blog/${slug}`,
  };

  return (
    <article className="mx-auto max-w-[1200px] px-6 pb-28 pt-36 lg:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Reveal>
        <Link
          href="/blog"
          className="group mb-10 inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.15em] text-subtle transition-colors hover:text-accent"
        >
          <ArrowLeft size={13} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
          TODOS OS ARTIGOS
        </Link>

        <div className="max-w-3xl">
          <p className="font-mono text-[0.7rem] tracking-wider text-subtle">
            {formatDate(post.meta.date).toUpperCase()} · {post.meta.readingTime} MIN DE LEITURA
            {post.meta.draft && <span className="ml-3 text-accent">RASCUNHO</span>}
          </p>
          <h1 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">{post.meta.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{post.meta.description}</p>
        </div>
      </Reveal>

      <Reveal className="mt-14 border-t border-line pt-12">
        <div className="prose">
          <MDXRemote source={post.content} />
        </div>
      </Reveal>
    </article>
  );
}
