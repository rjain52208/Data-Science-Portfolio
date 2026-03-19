import { portfolio } from "@/data/portfolio";
import { SocialLinks } from "@/components/social-links";

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="text-sm font-semibold tracking-tight">{portfolio.personal.name}</div>
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} · {portfolio.footer.note}
          </div>
        </div>
        <SocialLinks size="sm" />
      </div>
    </footer>
  );
}

