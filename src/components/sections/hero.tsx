"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <Card className="rounded-[2rem] p-6">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold tracking-tight text-foreground">Portfolio Highlights</div>
          <div className="text-xs font-medium text-muted-foreground">Data science · ML · analytics</div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { k: "Fraud PR-AUC", v: "0.343 → 0.495" },
            { k: "False positives", v: "−19.4% @ 0.80 recall" },
            { k: "Job index", v: "~8,000 descriptions" },
            { k: "Query latency", v: "<300ms avg" },
          ].map((x) => (
            <div key={x.k} className="rounded-2xl border border-border bg-secondary px-4 py-3 shadow-sm">
              <div className="text-xs font-medium text-muted-foreground">{x.k}</div>
              <div className="mt-1 text-sm font-semibold text-foreground">{x.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-border bg-background p-5">
          <div className="text-xs font-medium text-muted-foreground">Systems I ship</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["ETL + validation", "Model evaluation", "Explainability", "Retrieval + ranking", "APIs", "Dashboards"].map(
              (t) => (
                <div key={t} className="rounded-xl bg-secondary px-3 py-2 text-xs font-medium text-foreground">
                  {t}
                </div>
              ),
            )}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-background px-5 py-4">
          <div className="text-sm font-semibold text-foreground">Featured Projects</div>
          <div className="text-sm font-medium text-primary">Fraud Risk · Semantic Resume</div>
        </div>
      </Card>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-network network-mask opacity-70" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-gradient font-semibold">{portfolio.personal.headline}</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {portfolio.personal.name}
              <span className="text-gradient">.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
              {portfolio.personal.intro}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#projects"
                className={cn("rounded-full", buttonVariants({ variant: "default", size: "default" }))}
              >
                View Projects <ArrowDownRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href={portfolio.personal.resumeHref}
                download
                className={cn("rounded-full", buttonVariants({ variant: "outline", size: "default" }))}
              >
                Download Resume <Download className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#contact"
                className={cn("rounded-full", buttonVariants({ variant: "secondary", size: "default" }))}
              >
                Contact Me <Mail className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <HeroIllustration />
        </Reveal>
      </div>
    </section>
  );
}

