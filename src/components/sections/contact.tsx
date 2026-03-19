"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio inquiry — ${name || "Recruiter"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
    );
    return `mailto:${portfolio.personal.email}?subject=${subject}&body=${body}`;
  }, [name, email, message]);

  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Let’s talk."
            description={portfolio.contact.cta}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <Card className="rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="text-sm font-semibold tracking-tight">Reach me directly</div>
              <div className="mt-4 space-y-3">
                <a
                  className="flex items-center justify-between rounded-2xl border border-border bg-background px-4 py-3 text-sm transition hover:bg-secondary"
                  href={`mailto:${portfolio.personal.email}`}
                >
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4 text-primary" />
                    Email
                  </span>
                  <span className="font-medium">{portfolio.personal.email}</span>
                </a>
                <a
                  className="flex items-center justify-between rounded-2xl border border-border bg-background px-4 py-3 text-sm transition hover:bg-secondary"
                  href={`tel:${portfolio.personal.phone.replace(/[^+0-9]/g, "")}`}
                >
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" />
                    Phone
                  </span>
                  <span className="font-medium">{portfolio.personal.phone}</span>
                </a>
              </div>

              <div className="mt-5">
                <div className="text-xs font-medium text-muted-foreground">Connect</div>
                <div className="mt-3">
                  <SocialLinks />
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="text-sm font-semibold tracking-tight">Send a message</div>
              <div className="mt-4 grid grid-cols-1 gap-3">
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  inputMode="email"
                />
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message"
                  className="min-h-[132px]"
                />
                <a href={mailto} className={cn("rounded-full", buttonVariants({ variant: "default" }))}>
                  Open email client
                </a>
                <div className="text-xs text-muted-foreground">
                  This is a frontend-only form that opens your email client (no backend).
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

