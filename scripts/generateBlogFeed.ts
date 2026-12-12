import { readdir, readFile, mkdir, writeFile } from "fs/promises";
import { existsSync } from "fs";
import { join, resolve } from "path";
import matter from "gray-matter";

export interface BlogFeedItem {
  slug: string;
  title: string;
  category: string;
  categoryIcon?: string;
  description: string;
  date: string;
  source: "xmcl";
  image: {
    url: string;
    width: number;
    height: number;
  };
  images: string[];
  link: string;
  author?: string;
}

export interface BlogFeedManifest {
  generatedAt: string;
  defaultLocale: "en";
  locales: Record<string, BlogFeedItem[]>;
}

const XMCL_BLOG_BASE_URL = "https://xmcl.app";

const CATEGORY_ICONS: Record<string, string> = {
  release: "🚀",
  announcement: "📢",
  engineering: "⚙️",
  guide: "📖",
  community: "💬",
};

const IGNORED_IMAGE_PATTERNS = [
  /\/logo(?:\.[a-z0-9]+)?$/i,
  /favicon/i,
  /avatars\.githubusercontent\.com/i,
  /^https?:\/\/github\.com\/[^/]+\.png(?:\?.*)?$/i,
  /img\.shields\.io/i,
  /^data:image\/svg\+xml/i,
];

function resolveBlogUrl(raw: string, baseUrl = XMCL_BLOG_BASE_URL): string | null {
  try {
    return new URL(raw.trim(), baseUrl).toString();
  } catch {
    return null;
  }
}

export function extractBlogPostImages(
  body: string,
  cover?: string,
  baseUrl = XMCL_BLOG_BASE_URL,
  limit = 4,
): string[] {
  const seen = new Set<string>();
  const images: string[] = [];

  const addImage = (raw: string | undefined) => {
    if (!raw || images.length >= limit) return;
    const resolved = resolveBlogUrl(raw, baseUrl);
    if (!resolved) return;
    if (IGNORED_IMAGE_PATTERNS.some((pattern) => pattern.test(resolved))) return;
    if (seen.has(resolved)) return;
    seen.add(resolved);
    images.push(resolved);
  };

  addImage(cover);

  const combinedImgRegex =
    /!\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)|<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
  let match: RegExpExecArray | null;
  while ((match = combinedImgRegex.exec(body)) !== null && images.length < limit) {
    addImage(match[1] ?? match[2]);
  }

  return images;
}

function extractFallbackExcerpt(body: string): string {
  const cleaned = body
    .replace(/<PostDetail[^>]*>/gi, "")
    .replace(/<\/PostDetail>/gi, "")
    .replace(/:::[\s\S]*?:::/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#+\s+.*$/gm, "")
    .replace(/[*_`~]/g, "");

  const firstParagraph = cleaned
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .find((p) => p.length > 0);

  if (!firstParagraph) return "";
  if (firstParagraph.length <= 260) return firstParagraph;
  return `${firstParagraph.slice(0, 257).trimEnd()}…`;
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    return value.trim();
  }
  return "";
}

async function readLocalePosts(
  srcDir: string,
  locale: string,
  baseUrl = XMCL_BLOG_BASE_URL,
): Promise<Map<string, BlogFeedItem>> {
  const postsDir = join(srcDir, locale, "blog", "posts");
  const result = new Map<string, BlogFeedItem>();
  if (!existsSync(postsDir)) {
    return result;
  }

  const entries = await readdir(postsDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".md")) continue;
    const slug = entry.name.slice(0, -3);
    const raw = await readFile(join(postsDir, entry.name), "utf-8");
    const parsed = matter(raw);
    const data = parsed.data as Record<string, unknown>;
    const title = typeof data.title === "string" ? data.title.trim() : "";
    if (!title) continue;

    const category =
      typeof data.category === "string" && data.category.trim()
        ? data.category.trim()
        : "Blog";
    const categoryIcon = CATEGORY_ICONS[category.toLowerCase()];
    const date = normalizeDate(data.date);
    const description =
      typeof data.description === "string" && data.description.trim()
        ? data.description.trim()
        : extractFallbackExcerpt(parsed.content);
    const cover = typeof data.cover === "string" ? data.cover : undefined;
    const images = extractBlogPostImages(parsed.content, cover, baseUrl, 4);
    const author =
      typeof data.author === "string" && data.author.trim()
        ? data.author.trim()
        : undefined;

    result.set(slug, {
      slug,
      title,
      category,
      categoryIcon,
      description,
      date,
      source: "xmcl",
      image: {
        url: images[0] ?? "",
        width: 0,
        height: 0,
      },
      images,
      link: `${baseUrl}/${locale}/blog/posts/${slug}`,
      author,
    });
  }

  return result;
}

function sortByDateDesc(items: BlogFeedItem[]): BlogFeedItem[] {
  return [...items].sort((a, b) => {
    const timeA = Date.parse(a.date);
    const timeB = Date.parse(b.date);
    if (!Number.isNaN(timeA) && !Number.isNaN(timeB)) {
      return timeB - timeA;
    }
    return b.date.localeCompare(a.date);
  });
}

export async function generateBlogFeeds(
  srcDir = resolve("src"),
  distDir = resolve(".vitepress", "dist"),
  baseUrl = XMCL_BLOG_BASE_URL,
): Promise<BlogFeedManifest> {
  const dirEntries = await readdir(srcDir, { withFileTypes: true });
  const candidateLocales = dirEntries
    .filter((d) => d.isDirectory() && d.name !== "assets")
    .map((d) => d.name)
    .filter((loc) => existsSync(join(srcDir, loc, "blog", "posts")));

  const enPosts = await readLocalePosts(srcDir, "en", baseUrl);
  const locales: Record<string, BlogFeedItem[]> = {
    en: sortByDateDesc(Array.from(enPosts.values())),
  };

  for (const locale of candidateLocales) {
    if (locale === "en") continue;
    const localePosts = await readLocalePosts(srcDir, locale, baseUrl);
    if (localePosts.size === 0) continue;

    // Merge with English fallback for untranslated posts
    const merged = new Map<string, BlogFeedItem>(enPosts);
    for (const [slug, item] of localePosts.entries()) {
      merged.set(slug, item);
    }
    locales[locale] = sortByDateDesc(Array.from(merged.values()));
  }

  const manifest: BlogFeedManifest = {
    generatedAt: new Date().toISOString(),
    defaultLocale: "en",
    locales,
  };

  await mkdir(distDir, { recursive: true });
  await writeFile(
    join(distDir, "blog-feed.json"),
    JSON.stringify(manifest, null, 2),
    "utf-8",
  );

  for (const [locale, items] of Object.entries(locales)) {
    const localeBlogDir = join(distDir, locale, "blog");
    await mkdir(localeBlogDir, { recursive: true });
    await writeFile(
      join(localeBlogDir, "feed.json"),
      JSON.stringify(items, null, 2),
      "utf-8",
    );
  }

  return manifest;
}
