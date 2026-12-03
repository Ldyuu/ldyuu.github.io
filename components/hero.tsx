import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { profile } from "@/content/profile";
import { heroImage } from "@/lib/site";
import { LocalTime } from "./local-time";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="index-mark" aria-hidden="true" />{profile.role}</p>
        <h1 id="hero-title">{profile.headline}<br /><em>{profile.emphasis}</em></h1>
        <p className="hero-description">{profile.description}</p>
        <div className="hero-actions">
          <Link href="/#work" className="button button-primary">View work</Link>
          <Link href="/#contact" className="button button-outline">Get in touch</Link>
          <a className="resume-link" href="/alex-chen-resume.pdf" download><Download size={15} /> Résumé</a>
        </div>
      </div>
      <figure className="hero-figure">
        <div className="hero-photo">
          <Image src={heroImage} fill preload sizes="(max-width: 780px) 92vw, 460px"
            alt="Daylight cuts across the stairs of an exposed concrete atrium" />
        </div>
        <figcaption>
          <span className="availability"><i aria-hidden="true" />{profile.availability}</span>
          <LocalTime />
        </figcaption>
      </figure>
    </section>
  );
}
