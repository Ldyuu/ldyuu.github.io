"use client";

import { useEffect, useState } from "react";
import { Rss } from "lucide-react";
import { profile } from "@/content/profile";

export function Footer({ year }: { year: string }) {
  const [currentYear, setCurrentYear] = useState(year);
  useEffect(() => {
    setCurrentYear(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: profile.timeZone }).format(new Date()));
  }, []);

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="mono">© {currentYear} {profile.brand} <span>· Sample portfolio</span></p>
        <div className="footer-links">
          {profile.social.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>)}
          <a href="/feed.xml"><Rss size={14} /> RSS</a>
        </div>
      </div>
    </footer>
  );
}
