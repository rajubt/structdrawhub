import Link from "next/link";
import { getArticles, getVideos, getResources } from "@/lib/content";
import { articles as fallbackArticles, videos as fallbackVideos, resources as fallbackResources } from "@/lib/data";
import ArticleCard from "@/components/ArticleCard";
import AdBanner from "@/components/AdBanner";

export default function HomePage() {
  const fileArticles = getArticles();
  const articles = fileArticles.length > 0 ? fileArticles : fallbackArticles;
  const fileVideos = getVideos();
  const videos = fileVideos.length > 0 ? fileVideos : fallbackVideos;
  const fileResources = getResources();
  const resources = fileResources.length > 0 ? fileResources : fallbackResources;

  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const latest = articles.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1e3a5f] via-[#2c5282] to-[#1a365d] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-[#e67e22] text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            Structural Engineering Knowledge Hub
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
            Learn Structural Design &<br />
            <span className="text-[#e67e22]">Drawing Interpretation</span>
          </h1>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            In-depth articles, worked design examples, structural drawing galleries, video lessons, and free downloadable resources — all aligned with Indian Standards.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/articles"
              className="bg-[#e67e22] hover:bg-[#d35400] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Browse Articles
            </Link>
            <Link
              href="/videos"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg border border-white/30 transition-colors"
            >
              Watch Videos
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { label: "Articles", value: `${articles.length}+` },
            { label: "Video Lessons", value: `${videos.length}+` },
            { label: "Drawing Examples", value: "8+" },
            { label: "Free Resources", value: `${resources.length}+` },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-extrabold text-[#1e3a5f]">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Ad */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <AdBanner size="banner" />
      </div>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">Browse by Topic</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {[
            { name: "RCC Design", icon: "🏗️", color: "bg-blue-50 border-blue-200 hover:bg-blue-100" },
            { name: "Steel Design", icon: "⚙️", color: "bg-gray-50 border-gray-200 hover:bg-gray-100" },
            { name: "Foundation", icon: "🪨", color: "bg-amber-50 border-amber-200 hover:bg-amber-100" },
            { name: "Drawings", icon: "📐", color: "bg-green-50 border-green-200 hover:bg-green-100" },
            { name: "Seismic Design", icon: "🌍", color: "bg-red-50 border-red-200 hover:bg-red-100" },
            { name: "Fundamentals", icon: "📚", color: "bg-purple-50 border-purple-200 hover:bg-purple-100" },
          ].map((cat) => (
            <Link
              key={cat.name}
              href={`/articles?category=${encodeURIComponent(cat.name)}`}
              className={`${cat.color} border rounded-xl p-4 text-center transition-colors`}
            >
              <div className="text-2xl mb-2">{cat.icon}</div>
              <p className="text-sm font-semibold text-[#1e3a5f]">{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Articles */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#1e3a5f]">Featured Articles</h2>
          <Link href="/articles" className="text-sm font-semibold text-[#e67e22] hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* Mid Ad */}
      <div className="max-w-7xl mx-auto px-4">
        <AdBanner size="rectangle" />
      </div>

      {/* Latest Articles + Sidebar */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Latest */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">Latest Articles</h2>
            <div className="space-y-4">
              {latest.map((article) => (
                <div
                  key={article.slug}
                  className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow"
                >
                  <span className="text-xs font-semibold text-[#e67e22] bg-orange-50 px-2 py-0.5 rounded-full">
                    {article.category}
                  </span>
                  <h3 className="mt-2 font-bold text-[#1e3a5f] hover:text-[#e67e22] transition-colors">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">{article.excerpt}</p>
                  <div className="mt-2 text-xs text-gray-400">
                    {article.date} · {article.readTime}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AdBanner size="rectangle" />

            {/* Videos Preview */}
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-[#1e3a5f] mb-4">▶ Recent Videos</h3>
              <ul className="space-y-3">
                {videos.slice(0, 4).map((v) => (
                  <li key={v.id}>
                    <Link href="/videos" className="text-sm text-gray-700 hover:text-[#e67e22] transition-colors line-clamp-2">
                      {v.title}
                    </Link>
                    <p className="text-xs text-gray-400 mt-0.5">{v.duration} · {v.category}</p>
                  </li>
                ))}
              </ul>
              <Link href="/videos" className="block mt-4 text-sm font-semibold text-[#e67e22] hover:underline">
                All videos →
              </Link>
            </div>

            {/* Resources CTA */}
            <div className="bg-[#1e3a5f] text-white rounded-xl p-5">
              <h3 className="font-bold mb-3">Free Downloads</h3>
              <p className="text-sm text-gray-300 mb-4">IS codes, design spreadsheets, AutoCAD templates, and more.</p>
              <Link
                href="/resources"
                className="block bg-[#e67e22] hover:bg-[#d35400] text-white text-center font-semibold text-sm py-2.5 rounded-lg transition-colors"
              >
                Browse Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Ad */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <AdBanner size="banner" />
      </div>
    </div>
  );
}
