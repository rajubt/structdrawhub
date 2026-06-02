import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-[#e67e22]">⬡</span> StructDrawHub
            </h3>
            <p className="text-sm leading-relaxed">
              Your complete resource for structural design learning, drawing interpretation, and engineering knowledge.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/articles", label: "Articles & Tutorials" },
                { href: "/gallery", label: "Drawing Gallery" },
                { href: "/videos", label: "Video Lessons" },
                { href: "/resources", label: "Downloads" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#e67e22] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics */}
          <div>
            <h4 className="text-white font-semibold mb-3">Topics</h4>
            <ul className="space-y-2 text-sm">
              {["RCC Design", "Steel Design", "Foundation Design", "Seismic Design", "Structural Drawings"].map((t) => (
                <li key={t}>
                  <Link href={`/articles?category=${encodeURIComponent(t)}`} className="hover:text-[#e67e22] transition-colors">
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-white font-semibold mb-3">About</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-[#e67e22] transition-colors">About Us</Link></li>
              <li><Link href="/about#contact" className="hover:text-[#e67e22] transition-colors">Contact</Link></li>
              <li><Link href="/about#disclaimer" className="hover:text-[#e67e22] transition-colors">Disclaimer</Link></li>
            </ul>
            <div className="mt-4 text-xs">
              <p>Content is for educational purposes only. Always verify with relevant IS codes and a qualified engineer.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2c5282] mt-8 pt-6 text-sm text-center text-gray-400">
          <p>© {new Date().getFullYear()} StructDrawHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
