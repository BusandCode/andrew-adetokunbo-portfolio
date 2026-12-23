import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Buttons out to the live product and its code. */
export function ProjectLinks({ project, dark, className }: { project: Project; dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {project.links.map((l) => {
        const code = l.href.includes("github.com");
        return (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group/link inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-[14px] font-semibold transition-colors",
              dark ? "border-paper/40 hover:bg-paper hover:text-ink" : "border-ink/20 hover:border-ink hover:bg-ink hover:text-paper"
            )}
          >
            {code && <Github className="h-4 w-4" aria-hidden />}
            {l.label}
            <span className="sr-only">: {project.name}, opens in a new tab</span>
            {!code && <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden />}
          </a>
        );
      })}
    </div>
  );
}
