import Image from "next/image";
import Link from "next/link";
import { AudioLines, Download, RadioTower, Sparkle } from "lucide-react";
import { profile } from "@/content/profile";
import { heroAlt, heroImage } from "@/lib/site";
import { CornerReticle } from "./chamfer-card";
import { LocalTime } from "./local-time";
import { OrbitScene } from "./orbit-scene";

function Observatory() {
  return (
    <figure className="observatory">
      <div className="observation-frame">
        <Image src={heroImage} alt={heroAlt} fill preload sizes="(max-width: 680px) 100vw, 760px" />
        <OrbitScene />
      </div>
      <CornerReticle />
      <figcaption className="observation-caption mono"><span className="index-mark" aria-hidden="true" />MERIDIAN <span>行星观测图</span></figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-main">
        <Observatory />
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><Sparkle size={15} fill="currentColor" /> 开拓者档案 <span> / </span><span lang="en">PERSONNEL FILE</span></p>
          <h1 id="hero-title" lang="en">{profile.name}</h1>
          <div className="hero-role"><span className="path-emblem" aria-hidden="true">✦</span><span>{profile.pathName}</span><span className="hero-role-divider" aria-hidden="true" />{profile.role}</div>
          <p className="hero-description">{profile.description}</p>
          <div className="hero-actions">
            <Link href="/#work" className="button button-primary"><Sparkle size={16} />查看开拓记录</Link>
            <Link href="/#contact" className="button button-outline"><RadioTower size={16} />发送星际通讯</Link>
            <a className="resume-link" href="/alex-chen-resume.pdf" download aria-label="下载示例简历"><Download size={16} />简历</a>
          </div>
        </div>
      </div>
      <div className="hero-status">
        <span className="identity-code mono"><span aria-hidden="true">◇</span> UID <strong>{profile.identifier}</strong></span>
        <span className="availability"><i aria-hidden="true" /><span className="mono">WARP READY</span><span>{profile.availability}</span></span>
        <span className="hero-coordinates"><AudioLines size={15} aria-hidden="true" /><LocalTime /></span>
      </div>
    </section>
  );
}
