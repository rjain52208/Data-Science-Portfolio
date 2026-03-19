"use client";

import type { Project } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";

function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-secondary px-4 py-3">
      <div className="text-[11px] font-medium text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
      {note ? <div className="mt-1 text-[11px] text-muted-foreground">{note}</div> : null}
    </div>
  );
}

function CaseStudyBody({ project }: { project: Project }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {project.metrics.map((m) => (
          <Metric key={m.label} label={m.label} value={m.value} note={m.note} />
        ))}
      </div>

      <div className="space-y-6">
        {project.caseStudy.map((s) => (
          <div key={s.title} className="space-y-3">
            <div className="text-sm font-semibold tracking-tight">{s.title}</div>
            <p className="text-sm leading-6 text-muted-foreground">{s.body}</p>
            {s.bullets?.length ? (
              <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <Card className="rounded-3xl p-6 transition-shadow duration-200 hover:shadow-md">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-2">
          <div className="text-base font-semibold tracking-tight">{project.title}</div>
          <div className="text-sm text-muted-foreground">{project.subtitle}</div>
          <div className="text-sm font-medium text-muted-foreground">{project.dateRange}</div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={cn("rounded-full", buttonVariants({ variant: "secondary" }))}
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </a>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={cn("rounded-full", buttonVariants({ variant: "outline" }))}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Live Demo
            </a>
          ) : null}

          <Dialog>
            <DialogTrigger render={<Button className="rounded-full" />}>
              Read Case Study <ExternalLink className="ml-2 h-4 w-4" />
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>{project.title}</DialogTitle>
              </DialogHeader>
              <div className="mt-2">
                <CaseStudyBody project={project} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator className="my-5 opacity-60" />

      <div className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Badge key={t} variant="secondary" className="rounded-full">
            {t}
          </Badge>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-background p-5">
          <div className="text-xs font-medium text-muted-foreground">Highlights</div>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
            {project.summaryBullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-background p-5">
          <Tabs defaultValue="metrics">
            <TabsList className="w-full">
              <TabsTrigger value="metrics" className="flex-1">
                Metrics
              </TabsTrigger>
              <TabsTrigger value="story" className="flex-1">
                Story
              </TabsTrigger>
            </TabsList>
            <TabsContent value="metrics" className="mt-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.metrics.map((m) => (
                  <Metric key={m.label} label={m.label} value={m.value} note={m.note} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="story" className="mt-4">
              <div className="space-y-3">
                <div className="text-xs font-medium text-muted-foreground">Case study outline</div>
                <div className="flex flex-wrap gap-2">
                  {project.caseStudy.map((s) => (
                    <Badge key={s.title} variant="secondary" className="rounded-full">
                      {s.title}
                    </Badge>
                  ))}
                </div>
                <div className="text-sm leading-6 text-muted-foreground">
                  Open “Read Case Study” for the full breakdown.
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-2">
        {project.visuals.images.map((img) => (
          <div
            key={img.src}
            className="overflow-hidden rounded-3xl border border-border bg-background"
          >
            <div className="relative aspect-[5/3] w-full">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            {img.caption ? (
              <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">{img.caption}</div>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}

