import type { ReactNode } from "react";

export function CornerReticle() {
  return <span className="corner-reticles" aria-hidden="true"><i /><i /><i /><i /></span>;
}

export function ChamferCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`chamfer-card ${className}`}><div className="chamfer-inner">{children}</div></div>;
}
