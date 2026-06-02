import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Article, GalleryItem, Video, Resource } from "./data";

const contentDir = path.join(process.cwd(), "content");

// ─── Articles ────────────────────────────────────────────────────────────────

export function getArticles(): Article[] {
  const dir = path.join(contentDir, "articles");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug: data.slug ?? filename.replace(".md", ""),
        title: data.title ?? "",
        excerpt: data.excerpt ?? "",
        category: data.category ?? "General",
        date: data.date ?? "",
        readTime: data.readTime ?? "",
        featured: data.featured ?? false,
        tags: data.tags ?? [],
        content,
      } as Article;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

export function getGalleryItems(): GalleryItem[] {
  const dir = path.join(contentDir, "gallery");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      return JSON.parse(raw) as GalleryItem;
    });
}

// ─── Videos ──────────────────────────────────────────────────────────────────

export function getVideos(): Video[] {
  const dir = path.join(contentDir, "videos");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      return JSON.parse(raw) as Video;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

// ─── Resources ───────────────────────────────────────────────────────────────

export function getResources(): Resource[] {
  const dir = path.join(contentDir, "resources");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      return JSON.parse(raw) as Resource;
    });
}
