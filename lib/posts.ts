import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  dateDisplay: string;
  summary: string;
  cover: string;
  pullquote: string;
  tags: string[];
};

export type Post = PostMeta & { html: string };

type Frontmatter = Record<string, string | string[]>;

function parseFrontmatter(raw: string): { data: Frontmatter; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { data: {}, body: raw };

  const data: Frontmatter = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      data[key] = value
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      data[key] = value.replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: raw.slice(match[0].length) };
}

function str(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

function metaFrom(fileName: string, data: Frontmatter): PostMeta {
  const fallbackSlug = fileName.replace(/\.md$/, "");
  return {
    slug: str(data.slug) || fallbackSlug,
    title: str(data.title) || fallbackSlug,
    date: str(data.date),
    dateDisplay: str(data.dateDisplay) || str(data.date),
    summary: str(data.summary),
    cover: str(data.cover),
    pullquote: str(data.pullquote),
    tags: Array.isArray(data.tags) ? data.tags : [],
  };
}

function postFiles(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
}

export function getAllPosts(): PostMeta[] {
  return postFiles()
    .map((f) => {
      const { data } = parseFrontmatter(fs.readFileSync(path.join(BLOG_DIR, f), "utf8"));
      return metaFrom(f, data);
    })
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

export function getPost(slug: string): Post | null {
  for (const f of postFiles()) {
    const { data, body } = parseFrontmatter(fs.readFileSync(path.join(BLOG_DIR, f), "utf8"));
    const meta = metaFrom(f, data);
    if (meta.slug === slug) {
      return { ...meta, html: marked.parse(body, { async: false }) as string };
    }
  }
  return null;
}
