"use client";

import { useState } from "react";
import { videos } from "@/lib/data";
import AdBanner from "@/components/AdBanner";

const videoCategories = ["All", "RCC Design", "Steel Design", "Foundation", "Drawings"];

export default function VideosPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [playing, setPlaying] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#1e3a5f] mb-2">Video Lessons</h1>
        <p className="text-gray-600">
          Watch detailed structural design tutorials with step-by-step worked examples.
        </p>
      </div>

      <AdBanner size="banner" />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 my-6">
        {videoCategories.map((cat) => (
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

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Thumbnail / Player */}
            <div className="relative bg-[#1e3a5f] h-52">
              {playing === video.id ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                  title={video.title}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <button
                  className="w-full h-full flex flex-col items-center justify-center gap-3 group"
                  onClick={() => setPlaying(video.id)}
                >
                  <div className="w-16 h-16 bg-[#e67e22] rounded-full flex items-center justify-center group-hover:bg-[#d35400] transition-colors shadow-lg">
                    <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <span className="text-white/80 text-sm">Click to play</span>
                  <span className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-0.5 rounded">
                    {video.duration}
                  </span>
                </button>
              )}
            </div>

            {/* Info */}
            <div className="p-5">
              <span className="text-xs font-semibold text-[#e67e22] bg-orange-50 px-2 py-0.5 rounded-full">
                {video.category}
              </span>
              <h3 className="mt-2 font-bold text-[#1e3a5f] leading-snug mb-2">{video.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{video.description}</p>
              <p className="text-xs text-gray-400 mt-2">{video.date}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <AdBanner size="banner" />
      </div>
    </div>
  );
}
