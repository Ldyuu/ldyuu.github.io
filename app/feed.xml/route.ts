import { articles } from "@/content/articles";
import { profile } from "@/content/profile";
import { siteTitle, siteUrl } from "@/lib/site";

export const dynamic = "force-static";
const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };

function xml(value: string) {
  return value.replace(/[&<>"']/g, (char) => entities[char]);
}

export function GET() {
  const items = articles.map((article) => {
    const url = xml(new URL(`/writing/${article.slug}/`, siteUrl).href);
    return `<item><title>${xml(article.titleZh)}</title><link>${url}</link><guid>${url}</guid><description>${xml(article.summary)}</description><pubDate>${new Date(article.date).toUTCString()}</pubDate></item>`;
  }).join("\n");
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${xml(siteTitle)}</title><link>${xml(siteUrl.href)}</link>
<description>${xml(profile.description)}</description><language>zh-CN</language>
<atom:link href="${xml(new URL("/feed.xml", siteUrl).href)}" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>`;

  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
