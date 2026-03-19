"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeader eyebrow="Education" title="Academic foundation." description="Computer science training with a focus on systems, NLP, algorithms, and databases." />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolio.education.map((e, idx) => (
            <Reveal key={e.school} delay={0.05 + idx * 0.05}>
              <Card className="rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
                <div className="text-base font-semibold tracking-tight">{e.program}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground/90">{e.school}</span> · {e.location}
                </div>
                <div className="mt-2 text-sm font-medium text-muted-foreground">{e.startOrGrad}</div>
                {e.details.length ? (
                  <div className="mt-4 space-y-2">
                    {e.details.map((d) => (
                      <div key={d} className="flex flex-wrap gap-2">
                        {d.split(" · ").map((x) => (
                          <Badge key={x} variant="secondary" className="rounded-full">
                            {x}
                          </Badge>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : null}
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

