"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Card } from "@/components/ui/card";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeader eyebrow="About" title="Applied ML + analytics, built for operations." description={portfolio.about.summary} />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolio.about.highlights.map((h, idx) => (
            <Reveal key={h.title} delay={0.05 + idx * 0.04}>
              <Card className="h-full rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-secondary">
                    <h.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-base font-semibold tracking-tight">{h.title}</div>
                    <p className="text-sm leading-6 text-muted-foreground">{h.body}</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

