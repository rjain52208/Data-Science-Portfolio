"use client";

import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "home");

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { root: null, threshold: [0.2, 0.35, 0.5], rootMargin: "-15% 0px -70% 0px" },
    );

    for (const el of elements) obs.observe(el);
    return () => obs.disconnect();
  }, [ids]);

  return active;
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const ids = useMemo(
    () => portfolio.nav.map((n) => n.href.replace("#", "")).filter(Boolean),
    [],
  );
  const active = useActiveSection(ids);

  return (
    <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-1.5">
      {portfolio.nav.map((item) => {
        const id = item.href.replace("#", "");
        const isActive = active === id;
        return (
          <a
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "rounded-full px-3 py-2 text-[13px] font-medium transition",
              "text-muted-foreground hover:text-foreground hover:bg-muted",
              isActive && "text-foreground bg-muted",
            )}
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="group inline-flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-sm">
            RJ
          </span>
          <span className="hidden text-sm font-semibold sm:block">
            {portfolio.personal.name}
          </span>
        </a>

        <nav className="hidden md:block">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={portfolio.personal.resumeHref}
            download
            className={cn(
              "hidden sm:inline-flex rounded-full",
              buttonVariants({ variant: "default" }),
            )}
          >
            Download Resume
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="outline" size="icon" className="md:hidden rounded-full" />}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px]">
              <SheetHeader>
                <SheetTitle>Navigate</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-4">
                <NavLinks onNavigate={() => setOpen(false)} />
                <a
                  href={portfolio.personal.resumeHref}
                  download
                  className={cn("rounded-full", buttonVariants({ variant: "default" }))}
                >
                  Download Resume
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

