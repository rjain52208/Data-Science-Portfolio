"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            title="Impact-driven work across data, ML, and reporting."
            description="A focus on measurable outcomes: faster pipelines, better model decisions, and cleaner stakeholder delivery."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4">
          {portfolio.experience.map((role, idx) => (
            <Reveal key={`${role.company}-${role.title}`} delay={0.04 + idx * 0.05}>
              <Card className="rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-col">
                    <div className="text-base font-semibold tracking-tight">{role.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground/90">{role.company}</span> · {role.location}
                    </div>
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {role.start} – {role.end}
                  </div>
                </div>

                <Separator className="my-5 opacity-60" />

                <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
                  {role.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {role.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full">
                      {t}
                    </Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

