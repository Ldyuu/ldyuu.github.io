"use client";

import { Check, Copy, Mail, RadioTower } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { ChamferCard } from "./chamfer-card";
import { useCopyEmail } from "./feedback";
import { SectionHeading } from "./section-heading";

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 3000;
const MIN_MESSAGE_LENGTH = 10;

function ContactForm() {
  const [draft, setDraft] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const email = String(form.get("email")).trim();
    const message = String(form.get("message")).trim();
    const subject = encodeURIComponent(`Studio Alex · 来自 ${name} 的通讯`);
    const body = encodeURIComponent(`${message}\r\n\r\n${name}\r\n回信地址：${email}`);
    setDraft(`mailto:${profile.email}?subject=${subject}&body=${body}`);
  }

  return (
    <form className="contact-form" onSubmit={submit} onInput={() => { if (draft) setDraft(""); }}>
      <fieldset>
        <label>姓名<input name="name" autoComplete="name" required maxLength={MAX_NAME_LENGTH} pattern=".*\S.*" /></label>
        <label>回信地址<input type="email" name="email" autoComplete="email" required maxLength={MAX_EMAIL_LENGTH} /></label>
        <label className="form-wide">通讯内容
          <textarea name="message" required rows={4} maxLength={MAX_MESSAGE_LENGTH} minLength={MIN_MESSAGE_LENGTH} onChange={(event) => {
            const field = event.currentTarget;
            field.setCustomValidity(field.value && field.value.trim().length < MIN_MESSAGE_LENGTH ? "请输入至少 10 个字符。" : "");
          }} />
        </label>
        <button className="button button-primary" type="submit"><RadioTower size={16} />生成通讯草稿</button>
      </fieldset>
      <div className="contact-feedback" role="status">
        {draft
          ? <p className="draft-ready"><Check size={15} />草稿已生成。<a href={draft}><Mail size={14} />在邮件客户端打开</a></p>
          : <p className="form-note">草稿在浏览器内生成，由邮件客户端确认发送。</p>}
      </div>
    </form>
  );
}

export function Contact() {
  const copy = useCopyEmail();
  return (
    <section id="contact" className="content-section contact-grid" aria-labelledby="contact-title">
      <div>
        <SectionHeading id="contact-title" label="COMMUNICATIONS" title="星际通讯"
          description="如果你有关于设计系统、前端架构或数据可视化的合作构想，欢迎来信。" />
        <div className="email-line">
          <span>{profile.email}</span>
          <button className="icon-button" onClick={copy} aria-label="复制邮箱地址" title="复制邮箱地址"><Copy size={16} /></button>
        </div>
        <p className="form-note">示例邮箱 · 可在个人资料中替换</p>
      </div>
      <ChamferCard className="form-panel"><ContactForm /></ChamferCard>
    </section>
  );
}
