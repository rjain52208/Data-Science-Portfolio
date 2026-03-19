import { portfolio, type SocialLink } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Github, Linkedin, Mail } from "lucide-react";

const iconMap: Record<SocialLink["icon"], React.ComponentType<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function SocialLinks({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const iconClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const buttonClass =
    size === "sm"
      ? "h-9 w-9"
      : "h-10 w-10";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {portfolio.personal.social.map((s) => {
        const Icon = iconMap[s.icon];
        return (
          <a
            key={s.href}
            href={s.href}
            aria-label={s.label}
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-border/70 bg-card/40 text-muted-foreground transition",
              "hover:text-foreground hover:border-border hover:bg-card/70",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              buttonClass,
            )}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noreferrer" : undefined}
          >
            <Icon className={iconClass} />
          </a>
        );
      })}
    </div>
  );
}

