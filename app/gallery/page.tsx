"use client";

import { useState } from "react";
import { galleryItems } from "@/lib/data";
import AdBanner from "@/components/AdBanner";
import Image from "next/image";

const galleryCategories = ["All", "RCC Structures", "Steel Structures", "Foundation", "Bridges"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category === activeCategory);

  const selectedItem = galleryItems.find((g) => g.id === selected);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#1e3a5f] mb-2">Structural Drawing Gallery</h1>
        <p className="text-gray-600">Browse structural drawings, details, and construction images across different structure types.</p>
      </div>

      <AdBanner size="banner" />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 my-6">
        {galleryCategories.map((cat) => (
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

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => setSelected(item.id)}
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <span className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-0.5 rounded-full">
                {item.category}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-[#1e3a5f] text-sm mb-1 line-clamp-2">{item.title}</h3>
              <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {item.tags.slice(0, 2).map((t) => (
                  <span key={t} className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <AdBanner size="banner" />
      </div>

      {/* Lightbox */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80">
              <Image
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#e67e22] bg-orange-50 px-2 py-0.5 rounded-full">
                {selectedItem.category}
              </span>
              <h2 className="text-xl font-bold text-[#1e3a5f] mt-2 mb-2">{selectedItem.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{selectedItem.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedItem.tags.map((t) => (
                  <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{t}</span>
                ))}
              </div>
              <button
                onClick={() => setSelected(null)}
                className="mt-4 px-4 py-2 bg-[#1e3a5f] text-white rounded-lg text-sm font-semibold hover:bg-[#2c5282] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
