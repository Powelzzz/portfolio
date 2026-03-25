import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticleBySlug, articles } from "@/data/articles";
import { ArticleDetailClient } from "./article-detail-client";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default function ArticleDetailPage({ params }: Props) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();
  return <ArticleDetailClient article={article} />;
}
