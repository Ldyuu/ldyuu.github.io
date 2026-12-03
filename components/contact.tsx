"use client";

import { Copy, LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { useCopyEmail } from "./feedback";
import { SectionHeading } from "./section-heading";

const PREVIEW_DELAY = 550;
type FormState = "ready" | "checking" | "checked";

function ContactForm() {
  const [state, setState] = useState<FormState>("ready");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("checking");
    await new Promise<void>((resolve) => window.setTimeout(resolve, PREVIEW_DELAY));
    setState("checked");
  }

  return (
    <form className="contact-form" onSubmit={submit} onInput={() => setState("ready")}>
      <fieldset disabled={state === "checking"}>
        <label>Your name<input name="name" autoComplete="name" required maxLength={120} pattern=".*\S.*" onInvalid={(event) => event.currentTarget.setCustomValidity("Enter your name.")} onInput={(event) => event.currentTarget.setCustomValidity("")} /></label>
        <label>Your email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label className="form-wide">What are you working on?
          <textarea name="message" required rows={4} maxLength={3000} minLength={10} onChange={(event) => {
            const field = event.currentTarget;
            field.setCustomValidity(field.value && field.value.trim().length < 10 ? "Write at least 10 characters." : "");
          }} />
        </label>
        <button className="button button-primary" type="submit">
          {state === "checking" ? <LoaderCircle className="spinner" size={16} /> : <Send size={15} />}
          {state === "checking" ? "Checking…" : "Preview submission"}
        </button>
      </fieldset>
      <p className="form-note" role="status">
        {state === "checked" ? "Preview complete. Your message was validated locally." : "Demo form. Messages stay in your browser."}
      </p>
    </form>
  );
}

export function Contact() {
  const copy = useCopyEmail();
  return (
    <section id="contact" className="content-section contact-grid" aria-labelledby="contact-title">
      <div>
        <SectionHeading id="contact-title" label="Contact" title="Let’s work together." description="Have a project that needs a good eye and careful engineering? I’d like to hear about it." />
        <div className="email-line">
          <span>{profile.email}</span>
          <button className="icon-button" onClick={copy} aria-label="Copy email address" title="Copy email address"><Copy size={16} /></button>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
