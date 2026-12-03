"use client";

import { useEffect, useState } from "react";
import { Github, Rss } from "lucide-react";
import { profile } from "@/content/profile";

export function Footer({ year }: { year: string }) {
  const [currentYear, setCurrentYear] = useState(year);
  useEffect(() => {
    setCurrentYear(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: profile.timeZone }).format(new Date()));
  }, []);

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="mono"><span className="footer-mark" aria-hidden="true">✦</span> © {currentYear} {profile.brand} <span>· 示例作品集</span></p>
        <div className="footer-links">
          {profile.social.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer">{label === "GitHub" && <Github size={14} />}{label}</a>)}
          <a href="/feed.xml"><Rss size={14} /> RSS</a>
        </div>
      </div>
    </footer>
  );
}
