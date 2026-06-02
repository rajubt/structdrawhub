import { getArticles } from "@/lib/content";
import { articles as fallback } from "@/lib/data";
import ArticlesClient from "@/components/ArticlesClient";

export default function ArticlesPage() {
  const fileArticles = getArticles();
  const articles = fileArticles.length > 0 ? fileArticles : fallback;
  return <ArticlesClient articles={articles} />;
}
