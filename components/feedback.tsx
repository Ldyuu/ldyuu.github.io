"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Check, CircleAlert } from "lucide-react";
import { profile } from "@/content/profile";

type Toast = { message: string; error?: boolean };
const ToastContext = createContext<((toast: Toast) => void) | null>(null);
const TOAST_DURATION = 3800;

export function Feedback({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), TOAST_DURATION);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  return (
    <ToastContext.Provider value={setToast}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toast && <div className="toast">{toast.error ? <CircleAlert size={17} /> : <Check size={17} />}{toast.message}</div>}
      </div>
    </ToastContext.Provider>
  );
}

export function useNotify() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error("Toast feedback requires a Feedback provider");
  return notify;
}

export function useCopyEmail() {
  const notify = useNotify();
  return async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      notify({ message: "邮箱已复制到剪贴板。" });
    } catch (error) {
      console.error("Clipboard write failed", error);
      notify({ message: "无法访问剪贴板，可在星际通讯模块选中邮箱地址。", error: true });
    }
  };
}
