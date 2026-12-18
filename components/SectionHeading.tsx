import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

/**
 * Section label = number + Yoruba word + English gloss, e.g. "02 — Iṣẹ́ · Work".
 */
export function SectionHeading({
  index,
  yoruba,
  english,
  title,
  intro,
  dark = false,
  className,
}: {
  index: string;
  yoruba: string;
  english: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:gap-10", className)}>
      <Reveal className="md:col-span-4">
        <p className={cn("eyebrow flex items-center gap-3", dark ? "text-paper/60" : "text-ink-faint")}>
          <span className={dark ? "text-ochre" : "text-primary"}>{index}</span>
          <span className={cn("h-px w-8", dark ? "bg-paper/25" : "bg-ink/20")} />
          <span>
            {yoruba} <span className="opacity-60">· {english}</span>
          </span>
        </p>
      </Reveal>
      <div className="md:col-span-8">
        <Reveal delay={0.05}>
          <h2
            className={cn(
              "display text-[36px] leading-[1.02] sm:text-[52px] lg:text-[60px]",
              dark ? "text-paper" : "text-ink"
            )}
          >
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.1}>
            <p className={cn("mt-5 max-w-xl text-[16.5px] leading-relaxed", dark ? "text-paper/70" : "text-ink-soft")}>
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
