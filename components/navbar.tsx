"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, sections } from "@/content/profile";
import { CommandPalette } from "./command-palette";
import { LocalTime } from "./local-time";
import { SoundToggle } from "./sound-toggle";
import { ThemeToggle } from "./theme-toggle";

function useActiveSection(path: string) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    if (path !== "/") return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActive(visible.target.id === "home" ? undefined : visible.target.id);
    }, { rootMargin: "-20% 0px -55% 0px" });
    for (const id of ["home", ...sections.map((section) => section.id)]) {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    }
    return () => observer.disconnect();
  }, [path]);
  if (path.startsWith("/work/")) return "work";
  if (path.startsWith("/writing/")) return "writing";
  return path === "/" ? active : undefined;
}

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Studio Alex 终端首页">
      <span aria-hidden="true" className="brand-mark">✦</span>
      <span><strong>{profile.brand}</strong><small className="mono">{profile.terminal}</small></span>
    </Link>
  );
}

export function Navbar() {
  const active = useActiveSection(usePathname());
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <div className="header-identity"><Brand /><div className="nav-clock"><LocalTime /></div></div>
        <nav className="primary-nav" aria-label="模块导航">
          {sections.map(({ label, id }) => (
            <Link key={id} href={`/#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}
              {active === id && <motion.span layoutId="nav-underline" className="nav-underline" transition={{ duration: 0.25 }} />}
            </Link>
          ))}
        </nav>
        <div className="nav-tools"><CommandPalette /><ThemeToggle /><SoundToggle /></div>
      </div>
    </header>
  );
}
