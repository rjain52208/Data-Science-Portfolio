"use client";

import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { ProjectCaseStudy } from "@/components/project-case-study";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Projects"
            title="Two end-to-end systems, presented as case studies."
            description="These are built to demonstrate real-world thinking: leakage-safe evaluation, operational thresholds, low-latency retrieval, reproducible runs, and reviewer-ready outputs."
          />
        </Reveal>

        <div className="mt-10 space-y-4">
          {portfolio.projects.map((p, idx) => (
            <Reveal key={p.key} delay={0.04 + idx * 0.06}>
              <ProjectCaseStudy project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

