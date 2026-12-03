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

export function useCopyEmail() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error("useCopyEmail requires a Feedback provider");

  return async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      notify({ message: "Email address copied" });
    } catch (error) {
      console.error("Clipboard write failed", error);
      notify({ message: "Couldn’t access the clipboard. Select the email in Contact to copy it.", error: true });
    }
  };
}
