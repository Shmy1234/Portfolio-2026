"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

/** Direct contact only: this site does not accept or send visitor messages. */
export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState("");
  const focusStyle = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  async function copyEmail() {
    setCopyStatus("");
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Copy is unavailable. Select the email address below, or use the email link.");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 scroll-mt-nav relative">
      <div className="container mx-auto px-4">
        <div className="painted-card oil-frame max-w-5xl mx-auto p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex-1 min-w-0">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-accent mb-3">
                A note from the studio
              </p>
              <h2 id="contact-heading" className="font-heading text-3xl md:text-4xl font-bold text-primary">
                Let&apos;s build something thoughtful.
              </h2>
              <p className="font-body text-muted-foreground mt-4 max-w-xl leading-relaxed">
                {profile.availability}
              </p>
              <p className="font-body text-sm text-muted-foreground mt-3">
                Reach me directly by email or connect on LinkedIn.
              </p>
            </div>
            <div aria-hidden="true" className="hidden md:flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-accent/40 bg-accent/10 text-accent font-heading text-2xl -rotate-6">
              SR
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <a href={`mailto:${profile.email}`} className={`inline-flex items-center justify-center gap-2 min-h-11 px-5 py-3 rounded-md bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors ${focusStyle}`}>
              <Mail aria-hidden="true" className="w-4 h-4" />
              Email me
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </a>
            <button type="button" onClick={copyEmail} className={`inline-flex items-center justify-center gap-2 min-h-11 px-4 py-3 rounded-md border border-border text-foreground hover:bg-muted transition-colors ${focusStyle}`}>
              <Copy aria-hidden="true" className="w-4 h-4" />
              Copy email
            </button>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 min-h-11 px-3 py-3 text-primary underline-offset-4 hover:underline ${focusStyle}`}>
              <Linkedin aria-hidden="true" className="w-4 h-4" />
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 min-h-11 px-3 py-3 text-primary underline-offset-4 hover:underline ${focusStyle}`}>
              <Github aria-hidden="true" className="w-4 h-4" />
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <p className="mt-5 font-body text-sm text-foreground break-words select-text">
            {profile.email}
          </p>
          <p className="mt-1 font-body text-xs text-muted-foreground">
            The email link opens your mail app. No message is sent by this website.
          </p>
          <p role="status" aria-live="polite" aria-atomic="true" className="min-h-6 mt-3 font-body text-sm text-foreground">
            {copyStatus}
          </p>
        </div>
      </div>
    </section>
  );
}
