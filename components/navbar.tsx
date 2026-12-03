"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, sections } from "@/content/profile";
import { CommandPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

function useActiveSection(path: string) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    if (path !== "/") return;
    const targets = sections.map(({ id }) => document.getElementById(id));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) {
        setActive(visible.target.id === "home" ? undefined : visible.target.id);
      }
    }, { rootMargin: "-20% 0px -55% 0px" });

    const home = document.getElementById("home");
    if (home) observer.observe(home);
    for (const target of targets) {
      if (target) observer.observe(target);
    }
    return () => observer.disconnect();
  }, [path]);
  if (path.startsWith("/work/")) return "work";
  if (path.startsWith("/writing/")) return "writing";
  return path === "/" ? active : undefined;
}

export function Brand() {
  return <Link className="brand" href="/"><span aria-hidden="true" className="brand-mark"><i /><i /><i /></span>{profile.brand}</Link>;
}

export function Navbar() {
  const active = useActiveSection(usePathname());
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="primary-nav" aria-label="Main navigation">
          {sections.map(({ label, id }) => (
            <Link key={id} href={`/#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}
              {active === id && <motion.span layoutId="nav-underline" className="nav-underline" transition={{ duration: 0.25 }} />}
            </Link>
          ))}
        </nav>
        <div className="nav-tools"><CommandPalette /><ThemeToggle /></div>
      </div>
    </header>
  );
}
