import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const siteUrl = new URL(process.env.SITE_URL ?? "https://studio-alex-design-engineering.antiqueflea10.chatgpt.site");
export const siteTitle = "Studio Alex — Design & Engineering";
export const heroImage = "/images/structure-and-light.webp";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${profile.brand}`,
      description,
      url: path,
      siteName: profile.brand,
      images: [{ url: heroImage, alt: "Light crossing a concrete stairwell" }],
    },
  };
}
