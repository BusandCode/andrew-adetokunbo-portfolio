import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { skills } from "@/lib/data";

export default function Stack() {
  return (
    <section id="stack" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="04"
          yoruba="Irinṣẹ́"
          english="Tools"
          title={
            <>
              The toolbox,{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-primary">well used.</span>
            </>
          }
        />

        <div className="mt-16 border-t border-ink/15">
          {skills.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.04}>
              <div className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-12 md:gap-10">
                <div className="flex items-baseline gap-3 md:col-span-4">
                  <span className="font-mono text-[11.5px] text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-[22px] font-semibold tracking-tight">{group.label}</h3>
                </div>
                <ul className="flex flex-wrap gap-2 md:col-span-8">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-ink/15 bg-paper px-4 py-2 text-[14px] font-medium text-ink transition-colors hover:border-primary hover:bg-primary hover:text-paper"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
