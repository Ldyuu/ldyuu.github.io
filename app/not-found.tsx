import Link from "next/link";
import { Radar, Sparkle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="shell inner-page not-found">
      <div className="lost-graphic" aria-hidden="true"><Radar size={188} strokeWidth={0.6} /></div>
      <p className="eyebrow"><span className="index-mark" aria-hidden="true" />404 / SIGNAL LOST</p>
      <h1 className="page-title">跃迁坐标丢失</h1>
      <p className="page-lede">当前坐标没有可读取的档案。返回主终端以重新定位。</p>
      <div className="hero-actions">
        <Link className="button button-primary" href="/"><Sparkle size={16} />返回主终端</Link>
      </div>
    </div>
  );
}
