"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Skills"
            title="A toolkit for ML, analytics engineering, and deployment."
            description="Grouped to mirror how I build: model + evaluate, engineer data, ship services, and communicate insights."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolio.skills.map((group, idx) => (
            <Reveal key={group.title} delay={0.05 + idx * 0.04}>
              <Card className="rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
                <div className="text-sm font-semibold tracking-tight">{group.title}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <Badge key={s} variant="secondary" className="rounded-full">
                      {s}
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

