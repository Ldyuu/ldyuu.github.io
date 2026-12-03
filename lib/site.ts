import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const siteUrl = new URL(process.env.SITE_URL ?? "https://ldyuu.github.io");
export const siteTitle = "Studio Alex — 星海档案";
export const heroImage = "/images/meridian-system.webp";
export const heroAlt = "Meridian 行星观测图，微光掠过银蓝色行星环";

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
      images: [{ url: heroImage, alt: heroAlt }],
    },
  };
}
