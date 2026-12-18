import { ArrowUpRight } from "lucide-react";
import { Adire } from "@/components/Adire";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Projects() {
  return (
    <section id="work" className="border-t border-ink/10 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="02"
          yoruba="Iṣẹ́"
          english="Work"
          title={
            <>
              Selected work,{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-primary">built for real people.</span>
            </>
          }
          intro="Payments, deliveries, meal plans, lessons. Products Nigerians use every day — designed, built and shipped end to end."
        />

        <div className="mt-20 space-y-24 sm:space-y-32">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                {/* Visual panel */}
                <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
                  <div
                    className="group relative aspect-[5/4] overflow-hidden rounded-xl sm:aspect-[16/11]"
                    style={{ backgroundColor: p.theme.bg, color: p.theme.fg }}
                  >
                    <Adire
                      variant={p.theme.pattern}
                      color={p.theme.fg}
                      size={64}
                      strokeWidth={1.2}
                      className="opacity-[0.16] transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div className="relative flex h-full flex-col justify-between p-6 sm:p-9">
                      <div className="flex items-start justify-between font-mono text-[11.5px] uppercase tracking-[0.14em] opacity-80">
                        <span>
                          {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                        </span>
                        <span>{p.tagline}</span>
                      </div>
                      <p className="font-serif text-[64px] italic leading-[0.9] tracking-[-0.02em] sm:text-[104px]">
                        {p.name}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {p.platforms.map((pl) => (
                          <span
                            key={pl}
                            className="rounded-full border px-3 py-1 text-[12.5px] font-medium backdrop-blur-sm"
                            style={{ borderColor: `${p.theme.fg}40`, backgroundColor: `${p.theme.fg}12` }}
                          >
                            {pl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Copy */}
                <Reveal delay={0.08} className={cn("lg:col-span-5", flip && "lg:order-1")}>
                  <p className="eyebrow text-primary">{p.tagline}</p>
                  <h3 className="display mt-3 text-[34px] leading-none sm:text-[42px]">{p.name}</h3>
                  <p className="mt-5 text-[17px] leading-relaxed text-ink">{p.description}</p>
                  <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ochre" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-mono text-[12px] leading-relaxed text-ink-faint">{p.stack.join("  /  ")}</p>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-7 inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-[14px] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      Visit live site
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
