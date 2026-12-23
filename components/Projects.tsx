import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Adire } from "@/components/Adire";
import { BrowserFrame, PhoneFrame } from "@/components/Frames";
import { Parallax, Tilt } from "@/components/Motion";
import { ProjectLinks } from "@/components/ProjectLinks";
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
          english="Work"
          title={
            <>
              Selected work,{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-primary">made for real people.</span>
            </>
          }
          intro="Payments, deliveries, meal plans and lessons: everyday problems, solved with software."
        />

        <div className="mt-20 space-y-24 sm:space-y-36">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.slug} className="group relative grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <Reveal y={60} className={cn("lg:col-span-7", flip && "lg:order-2")}>
                  <Tilt max={4}>
                    <div className="relative aspect-[5/4] overflow-hidden rounded-xl sm:aspect-[16/11]" style={{ backgroundColor: p.theme.bg }}>
                      <Adire
                        variant={p.theme.pattern}
                        color={p.theme.fg}
                        size={64}
                        strokeWidth={1.2}
                        className="opacity-[0.16] transition-transform duration-[1.2s] ease-out group-hover:scale-125"
                      />
                      <div className="absolute left-[-3%] top-[13%] w-[88%] transition-transform duration-700 ease-out group-hover:-translate-y-3">
                        <Parallax amount={40}>
                          <BrowserFrame shot={p.cover} sizes="(min-width: 1024px) 620px, 90vw" />
                        </Parallax>
                      </div>
                      <div
                        className="absolute bottom-[-9%] right-[5%] w-[23%] transition-transform duration-700 ease-out group-hover:-translate-y-[9%] group-hover:rotate-3"
                      >
                        <Parallax amount={90} rotate={10}>
                          <PhoneFrame shot={p.phone} sizes="(min-width: 1024px) 170px, 24vw" />
                        </Parallax>
                      </div>
                    </div>
                  </Tilt>
                </Reveal>

                <Reveal delay={0.08} className={cn("lg:col-span-5", flip && "lg:order-1")}>
                  <h3 className="font-serif text-[54px] italic leading-none tracking-[-0.02em] sm:text-[72px]">
                    {/* The link covers the whole card; the buttons below sit above it. */}
                    <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-8 focus-visible:after:outline-primary">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[21px] font-semibold leading-snug tracking-tight">{p.tagline}</p>
                  <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{p.description}</p>
                  <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ochre" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span aria-hidden className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-semibold text-paper transition-colors group-hover:bg-primary">
                      Read the case study
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <ProjectLinks project={p} className="relative z-20" />
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
