"use client";

import { Command } from "cmdk";
import { BookOpen, Compass, Copy, Moon, Search, Sun, Terminal } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { articles } from "@/content/articles";
import { sections } from "@/content/profile";
import { useCopyEmail } from "./feedback";
import { useThemeActions } from "./theme-toggle";

type TerminalEntriesProps = {
  navigate: (path: string) => void;
  run: (action: () => void) => void;
};

function TerminalEntries({ navigate, run }: TerminalEntriesProps) {
  const copy = useCopyEmail();
  const theme = useThemeActions();

  return (
    <Command.List>
      <Command.Empty>没有匹配的指令或档案。</Command.Empty>
      <Command.Group heading="导航">
        <Command.Item onSelect={() => navigate("/")}><Compass size={16} />个人档案</Command.Item>
        {sections.map(({ label, id }) => <Command.Item key={id} onSelect={() => navigate(`/#${id}`)}><Compass size={16} />{label}</Command.Item>)}
        <Command.Item onSelect={() => navigate("/writing/")}><BookOpen size={16} />完整智库归档</Command.Item>
      </Command.Group>
      <Command.Group heading="终端操作">
        <Command.Item onSelect={() => run(copy)}><Copy size={16} />复制邮箱</Command.Item>
        <Command.Item onSelect={() => run(theme.dark)}><Moon size={16} />星海暗夜</Command.Item>
        <Command.Item onSelect={() => run(theme.light)}><Sun size={16} />空间站浅色</Command.Item>
      </Command.Group>
      <Command.Group heading="智库档案">
        {articles.map((article) => (
          <Command.Item key={article.slug} keywords={[article.title, article.code, ...article.tags, article.summary]}
            onSelect={() => navigate(`/writing/${article.slug}/`)}>
            <BookOpen size={16} />{article.titleZh}<span className="mono command-entry-code">{article.code}</span>
          </Command.Item>
        ))}
      </Command.Group>
    </Command.List>
  );
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const router = useRouter();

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

  return (
    <>
      <button ref={trigger} className="icon-button command-trigger" aria-label="打开快捷指令" aria-keyshortcuts="Meta+K Control+K"
        onClick={() => { returnFocus.current = trigger.current; setOpen(true); }}>
        <Terminal size={17} /><kbd>⌘ K</kbd>
      </button>
      <Command.Dialog open={open} onOpenChange={(next) => next ? setOpen(true) : close(true)}
        label="快捷指令" overlayClassName="command-overlay" contentClassName="command-dialog">
        <div className="command-title eyebrow"><span className="index-mark" aria-hidden="true" />快捷指令 <span>COMMAND TERMINAL</span></div>
        <div className="command-input">
          <Search size={18} /><Command.Input autoFocus placeholder="搜索智库标题、编号或快捷指令…" />
          <button className="key-button" onClick={() => close(true)} aria-label="关闭快捷指令">Esc</button>
        </div>
        <TerminalEntries
          navigate={(path) => { close(false); router.push(path); }}
          run={(action) => { close(true); action(); }}
        />
        <div className="command-hint mono"><span><kbd>↑</kbd> <kbd>↓</kbd> 移动</span><span><kbd>↵</kbd> 确认</span></div>
      </Command.Dialog>
    </>
  );
}
