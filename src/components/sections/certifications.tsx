"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

export function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Certifications"
            title="Cloud + data science credentials."
            description="Selected certifications (images included where available)."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolio.certifications.map((c, idx) => (
            <Reveal key={c.title} delay={0.05 + idx * 0.05}>
              <Card className="rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-secondary">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-base font-semibold tracking-tight">{c.title}</div>
                    <div className="text-sm text-muted-foreground">{c.note}</div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Badge variant="secondary" className="rounded-full">
                        {c.issuer}
                      </Badge>
                    </div>
                  </div>
                </div>

                {c.image ? (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-background">
                    <img
                      src={c.image.src}
                      alt={c.image.alt}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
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

