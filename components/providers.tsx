"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { Feedback } from "./feedback";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} storageKey="studio-alex-meridian-theme">
      <MotionConfig reducedMotion="user">
        <Feedback>{children}</Feedback>
      </MotionConfig>
    </ThemeProvider>
  );
}
