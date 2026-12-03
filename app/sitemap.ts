import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.href },
    { url: new URL("/writing/", siteUrl).href },
    ...projects.map(({ slug }) => ({ url: new URL(`/work/${slug}/`, siteUrl).href })),
    ...articles.map(({ slug, date }) => ({ url: new URL(`/writing/${slug}/`, siteUrl).href, lastModified: date })),
  ];
}
