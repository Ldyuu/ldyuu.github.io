"use client";

import { Command } from "cmdk";
import { BookOpen, Compass, Copy, Monitor, Search, SunMoon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { articles } from "@/content/articles";
import { sections } from "@/content/profile";
import { useCopyEmail } from "./feedback";
import { useThemeActions } from "./theme-toggle";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const copy = useCopyEmail();
  const theme = useThemeActions();

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k" || event.repeat) return;
      event.preventDefault();
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    }
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  function close(restoreFocus: boolean) {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => (returnFocus.current ?? trigger.current)?.focus());
  }

  function navigate(path: string) {
    close(false);
    router.push(path);
  }

  function run(action: () => void) {
    close(true);
    action();
  }

  return (
    <>
      <button ref={trigger} className="icon-button command-trigger" aria-label="Open command menu" aria-keyshortcuts="Meta+K Control+K"
        onClick={() => { returnFocus.current = trigger.current; setOpen(true); }}>
        <Search size={17} /><kbd>⌘ K</kbd>
      </button>
      <Command.Dialog open={open} onOpenChange={(next) => next ? setOpen(true) : close(true)}
        label="Command menu" overlayClassName="command-overlay" contentClassName="command-dialog">
        <div className="command-input">
          <Search size={20} /><Command.Input autoFocus placeholder="Search articles or type a command…" />
          <button className="key-button" onClick={() => close(true)} aria-label="Close command menu">Esc</button>
        </div>
        <Command.List>
          <Command.Empty>No matching commands or articles.</Command.Empty>
          <Command.Group heading="Navigate">
            <Command.Item onSelect={() => navigate("/")}><Compass size={16} />Home</Command.Item>
            {sections.map(({ label, id }) => <Command.Item key={id} onSelect={() => navigate(`/#${id}`)}><Compass size={16} />{label}</Command.Item>)}
            <Command.Item onSelect={() => navigate("/writing/")}><BookOpen size={16} />Writing archive</Command.Item>
          </Command.Group>
          <Command.Group heading="Actions">
            <Command.Item onSelect={() => run(copy)}><Copy size={16} />Copy email</Command.Item>
            <Command.Item onSelect={() => run(theme.toggle)}><SunMoon size={16} />Toggle color theme</Command.Item>
            <Command.Item onSelect={() => run(theme.followSystem)}><Monitor size={16} />Follow system theme</Command.Item>
          </Command.Group>
          <Command.Group heading="Articles">
            {articles.map((article) => (
              <Command.Item key={article.slug} keywords={[...article.tags, article.summary]} onSelect={() => navigate(`/writing/${article.slug}/`)}>
                <BookOpen size={16} />{article.title}
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
        <div className="command-hint mono"><span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Select</span></div>
      </Command.Dialog>
    </>
  );
}
