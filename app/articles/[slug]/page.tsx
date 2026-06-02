import { getArticles, getArticle } from "@/lib/content";
import { articles as fallback } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import ArticleCard from "@/components/ArticleCard";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = getArticles();
  const all = articles.length > 0 ? articles : fallback;
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const articles = getArticles();
  const all = articles.length > 0 ? articles : fallback;
  const article = all.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} | StructDrawHub`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const fileArticles = getArticles();
  const articles = fileArticles.length > 0 ? fileArticles : fallback;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles.filter(
    (a) => a.slug !== slug && (a.category === article.category || a.tags.some((t) => article.tags.includes(t)))
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Top Ad */}
      <AdBanner size="banner" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-6">
        {/* Article */}
        <article className="lg:col-span-2">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500 mb-4 flex items-center gap-1">
            <Link href="/" className="hover:text-[#e67e22]">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-[#e67e22]">Articles</Link>
            <span>/</span>
            <span className="text-gray-700 truncate">{article.title}</span>
          </nav>

          {/* Meta */}
          <span className="inline-block text-xs font-semibold text-[#e67e22] bg-orange-50 px-3 py-1 rounded-full mb-4">
            {article.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1e3a5f] leading-tight mb-4">
            {article.title}
          </h1>

          <div className="flex items-center gap-3 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
            <span>📅 {article.date}</span>
            <span>·</span>
            <span>⏱ {article.readTime}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          {/* Content */}
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{
              __html: article.content
                .replace(/\n/g, "<br/>")
                .replace(/## (.+)/g, "<h2>$1</h2>")
                .replace(/### (.+)/g, "<h3>$1</h3>")
                .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                .replace(/`([^`]+)`/g, "<code>$1</code>")
                .replace(/> (.+)/g, "<blockquote>$1</blockquote>")
                .replace(/\| (.+) \|/g, (match) => {
                  const cells = match.split("|").filter((c) => c.trim());
                  return "<tr>" + cells.map((c) => `<td>${c.trim()}</td>`).join("") + "</tr>";
                }),
            }}
          />

          {/* Mid Article Ad */}
          <div className="my-8">
            <AdBanner size="rectangle" />
          </div>

          {/* Share / Navigation */}
          <div className="border-t border-gray-200 pt-6 mt-6 flex justify-between items-center">
            <Link href="/articles" className="text-sm font-semibold text-[#1e3a5f] hover:text-[#e67e22] transition-colors">
              ← Back to Articles
            </Link>
            <span className="text-sm text-gray-400">Share this article</span>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          <AdBanner size="rectangle" />

          {/* Related */}
          {related.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-[#1e3a5f] mb-4">Related Articles</h3>
              <div className="space-y-4">
                {related.map((r) => (
                  <div key={r.slug} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <Link
                      href={`/articles/${r.slug}`}
                      className="text-sm font-semibold text-[#1e3a5f] hover:text-[#e67e22] transition-colors line-clamp-2"
                    >
                      {r.title}
                    </Link>
                    <p className="text-xs text-gray-400 mt-1">{r.readTime}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resources CTA */}
          <div className="bg-[#1e3a5f] text-white rounded-xl p-5">
            <h3 className="font-bold mb-2">Free Downloads</h3>
            <p className="text-sm text-gray-300 mb-4">Design spreadsheets, IS codes, and AutoCAD templates.</p>
            <Link
              href="/resources"
              className="block bg-[#e67e22] text-white text-center text-sm font-semibold py-2.5 rounded-lg hover:bg-[#d35400] transition-colors"
            >
              Get Resources →
            </Link>
          </div>

          <AdBanner size="rectangle" />
        </aside>
      </div>

      {/* Related Articles Grid */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">More Articles You May Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <ArticleCard key={r.slug} article={r} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-8">
        <AdBanner size="banner" />
      </div>
    </div>
  );
}
