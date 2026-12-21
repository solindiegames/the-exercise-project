import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MessageCircle } from "lucide-react";
import { getAllArticles, getArticle } from "@/lib/learn";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/learn/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return { title: article.meta.title, description: article.meta.summary };
}

export default async function ArticlePage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const { meta, html } = article;

  return (
    <article>
      <header className="bg-forest text-offwhite">
        <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
          <Link
            href="/learn"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-sandstone hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All articles
          </Link>
          <p className="text-xs font-bold uppercase tracking-wider text-sandstone">
            {meta.category}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">{meta.title}</h1>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-offwhite/70">
            <Clock size={16} aria-hidden="true" /> {meta.readingTime} min read
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <div className="prose-tep text-lg text-charcoal/90" dangerouslySetInnerHTML={{ __html: html }} />

        <div className="mt-12 flex items-start gap-4 rounded-2xl bg-sandstone-light p-6">
          <MessageCircle size={28} className="shrink-0 text-accent" aria-hidden="true" />
          <div>
            <p className="font-heading text-lg font-bold text-forest">Got a question?</p>
            <p className="text-charcoal/80">
              Ask me at your next session, or{" "}
              <Link href="/contact#enquire" className="font-semibold text-accent underline">
                send me a message
              </Link>
              .
            </p>
          </div>
        </div>

        <p className="mt-8 text-sm text-charcoal/60">
          This is general information, not individual medical advice. Speak to your GP or physio
          about your specific situation.
        </p>
      </div>
    </article>
  );
}
