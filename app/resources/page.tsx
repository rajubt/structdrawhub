"use client";

import { useState } from "react";
import { resources } from "@/lib/data";
import AdBanner from "@/components/AdBanner";

const resourceCategories = ["All", "IS Codes", "Handbooks", "Spreadsheets", "Templates"];

const typeIcons: Record<string, string> = {
  PDF: "📄",
  Excel: "📊",
  DWG: "📐",
  ZIP: "🗜️",
};

const typeColors: Record<string, string> = {
  PDF: "bg-red-50 text-red-600",
  Excel: "bg-green-50 text-green-600",
  DWG: "bg-blue-50 text-blue-600",
  ZIP: "bg-yellow-50 text-yellow-600",
};

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? resources
      : resources.filter((r) => r.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#1e3a5f] mb-2">Resources & Downloads</h1>
        <p className="text-gray-600">
          Free IS codes, design spreadsheets, AutoCAD templates, and handbooks for structural engineers.
        </p>
      </div>

      <AdBanner size="banner" />

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 my-6 text-sm text-amber-800">
        <strong>Note:</strong> Resources marked with # are for reference linking purposes. Upload your own files and update the download URLs in <code>lib/data.ts</code>.
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {resourceCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat
                ? "bg-[#1e3a5f] text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-[#1e3a5f]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Resource List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((resource) => (
          <div
            key={resource.id}
            className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow flex gap-4 items-start"
          >
            {/* Icon */}
            <div className="text-3xl mt-0.5">{typeIcons[resource.type] ?? "📁"}</div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-bold text-[#1e3a5f] text-sm leading-snug">{resource.title}</h3>
                <span className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded ${typeColors[resource.type] ?? "bg-gray-100 text-gray-600"}`}>
                  {resource.type}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="bg-gray-100 px-2 py-0.5 rounded">{resource.category}</span>
                  <span>{resource.size}</span>
                </div>
                <a
                  href={resource.downloadUrl}
                  className="inline-flex items-center gap-1.5 bg-[#1e3a5f] hover:bg-[#2c5282] text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  download
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <AdBanner size="banner" />
      </div>

      {/* CTA */}
      <div className="mt-8 bg-gradient-to-r from-[#1e3a5f] to-[#2c5282] text-white rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Want to Contribute?</h2>
        <p className="text-gray-300 mb-4">Share your design spreadsheets, templates, or notes with the community.</p>
        <a
          href="/about#contact"
          className="inline-block bg-[#e67e22] hover:bg-[#d35400] text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
