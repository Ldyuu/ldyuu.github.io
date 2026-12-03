import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import { articles } from "@/content/articles";

const WORDS_PER_MINUTE = 200;
type Heading = { id: string; label: string; level: 2 | 3 };

export const readArticle = cache(async (slug: string) => {
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) return undefined;

  const source = await readFile(join(process.cwd(), "content", "articles", `${article.slug}.md`), "utf8");
  const processor = unified().use(remarkParse).use(remarkRehype).use(rehypeSlug).use(rehypeHighlight).use(rehypeStringify);
  const tree = await processor.run(processor.parse(source));
  const headings: Heading[] = [];

  visit(tree, "element", (node) => {
    const id = node.properties.id;
    if ((node.tagName === "h2" || node.tagName === "h3") && typeof id === "string") {
      headings.push({ id, label: toString(node), level: node.tagName === "h2" ? 2 : 3 });
    }
  });

  const words = toString(tree).trim().split(/\s+/u).length;
  return {
    ...article,
    headings,
    html: processor.stringify(tree),
    minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
  };
});

export async function articleIndex() {
  return Promise.all(articles.map(async (article) => {
    const full = await readArticle(article.slug);
    if (!full) throw new Error(`Missing indexed article: ${article.slug}`);
    return { ...article, minutes: full.minutes };
  }));
}
