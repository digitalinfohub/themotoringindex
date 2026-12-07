import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/editorial/article-view";
import { articlesBySection, getArticle } from "@/lib/content/articles";
import { articleMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articlesBySection("guides").map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.section !== "guides") return {};
  return articleMetadata(article);
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.section !== "guides") notFound();
  return <ArticleView article={article} />;
}
