import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const contentDir = path.join(process.cwd(), "content", "learn");

export type ArticleMeta = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  readingTime: number;
  date: string;
};

function readingTime(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

function parseFile(fileName: string) {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(contentDir, fileName), "utf8");
  const { data, content } = matter(raw);
  const meta: ArticleMeta = {
    slug,
    title: data.title,
    category: data.category,
    summary: data.summary,
    date: data.date,
    readingTime: readingTime(content),
  };
  return { meta, content };
}

export function getAllArticles(): ArticleMeta[] {
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parseFile(f).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticle(slug: string) {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(contentDir, file))) return null;
  const { meta, content } = parseFile(file);
  const processed = await remark().use(html).process(content);
  return { meta, html: processed.toString() };
}
