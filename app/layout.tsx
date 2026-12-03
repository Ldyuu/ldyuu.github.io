import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { profile } from "@/content/profile";
import { heroImage, siteTitle, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteTitle, template: "%s · Studio Alex" },
  description: profile.description,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    type: "website",
    title: siteTitle,
    description: profile.description,
    siteName: profile.brand,
    images: [{ url: heroImage, alt: "Light crossing a concrete stairwell" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const year = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: profile.timeZone }).format(new Date());
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <a href="#main" className="skip-link">Skip to content</a>
          <Navbar />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer year={year} />
        </Providers>
      </body>
    </html>
  );
}
