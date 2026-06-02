import Link from "next/link";
import type { Article } from "@/lib/data";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      {/* Category badge */}
      <div className="px-5 pt-5">
        <span className="inline-block text-xs font-semibold text-[#e67e22] bg-orange-50 px-2.5 py-1 rounded-full">
          {article.category}
        </span>
      </div>

      <div className="px-5 pb-5 pt-3 flex flex-col flex-1">
        <h2 className="text-lg font-bold text-[#1e3a5f] leading-snug mb-2 line-clamp-2">
          <Link href={`/articles/${article.slug}`} className="hover:text-[#e67e22] transition-colors">
            {article.title}
          </Link>
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1 line-clamp-3">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-wrap gap-1">
            {article.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{article.readTime}</span>
        </div>

        <Link
          href={`/articles/${article.slug}`}
          className="mt-4 text-sm font-semibold text-[#1e3a5f] hover:text-[#e67e22] transition-colors flex items-center gap-1"
        >
          Read Article <span>→</span>
        </Link>
      </div>
    </article>
  );
}
