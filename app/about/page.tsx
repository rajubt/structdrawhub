import AdBanner from "@/components/AdBanner";
import Link from "next/link";

export const metadata = {
  title: "About | StructDrawHub",
  description: "Learn about StructDrawHub — your complete structural design and drawing learning resource.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-[#1e3a5f] mb-4">About StructDrawHub</h1>

      <AdBanner size="banner" />

      {/* Mission */}
      <section className="mt-8 prose max-w-none">
        <h2>Our Mission</h2>
        <p>
          StructDrawHub is a knowledge-sharing platform dedicated to structural engineering education. We provide detailed articles, worked design examples, drawing guides, and resources to help students, fresh graduates, and practicing engineers build their structural design skills.
        </p>
        <p>
          All content is aligned with <strong>Indian Standards (IS codes)</strong> and focuses on practical, real-world applications that you can directly apply to your projects.
        </p>

        <h2>What We Cover</h2>
        <ul>
          <li><strong>RCC Design</strong> — Beams, columns, slabs, footings as per IS 456:2000</li>
          <li><strong>Steel Design</strong> — IS 800:2007 Limit State Method, connections, trusses</li>
          <li><strong>Foundation Design</strong> — Isolated, combined, raft foundations, pile design</li>
          <li><strong>Seismic Design</strong> — IS 1893 and IS 13920 ductile detailing</li>
          <li><strong>Structural Drawings</strong> — Reading, interpreting, and preparing structural drawings</li>
          <li><strong>Pre-stressed Concrete</strong> — Post-tension and pre-tension design basics</li>
        </ul>

        <h2>Who Is This For?</h2>
        <ul>
          <li>Civil/Structural engineering students</li>
          <li>Fresh graduates and junior engineers</li>
          <li>Practicing engineers who want a quick reference</li>
          <li>Draftsmen and CAD technicians learning structural drawings</li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="mt-12 bg-white border border-gray-200 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-[#1e3a5f] mb-4">Contact Us</h2>
        <p className="text-gray-600 mb-6">
          Have questions, suggestions, or want to contribute content? We&apos;d love to hear from you.
        </p>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
                placeholder="your@email.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              placeholder="Article suggestion, feedback, etc."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              placeholder="Your message..."
            />
          </div>
          <button
            type="submit"
            className="bg-[#1e3a5f] hover:bg-[#2c5282] text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Disclaimer */}
      <section id="disclaimer" className="mt-10 bg-amber-50 border border-amber-200 rounded-2xl p-6 text-sm text-amber-900">
        <h3 className="font-bold text-lg mb-2">Disclaimer</h3>
        <p className="mb-2">
          The content on StructDrawHub is provided for <strong>educational and informational purposes only</strong>. While we strive for accuracy and alignment with Indian Standards, the material should not be used as a substitute for professional engineering judgment.
        </p>
        <p>
          Always verify designs with the latest versions of applicable IS codes and consult a qualified licensed structural engineer before implementing any design in construction.
        </p>
      </section>

      <div className="mt-10">
        <AdBanner size="banner" />
      </div>
    </div>
  );
}
