"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Adire } from "@/components/Adire";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { jobs } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="relative overflow-hidden bg-adire py-24 text-paper sm:py-32">
      <Adire variant="eleko" color="#F5F0E6" size={72} strokeWidth={1} className="opacity-[0.04]" />
      <div className="container relative">
        <SectionHeading
          dark
          index="03"
          yoruba="Ìrírí"
          english="Experience"
          title={
            <>
              Where I&apos;ve{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-ochre">put in the work.</span>
            </>
          }
        />

        <div className="mt-16 border-t border-line-dark">
          {jobs.map((job, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={job.title + job.company} delay={i * 0.05}>
                <div className="border-b border-line-dark">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 text-left md:grid-cols-12"
                  >
                    <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-paper/55 md:col-span-3">
                      {job.dates}
                    </span>
                    <span className="col-start-1 row-start-2 md:col-span-5 md:col-start-4 md:row-start-1">
                      <span className="block text-[21px] font-semibold leading-tight tracking-tight sm:text-[26px]">
                        {job.company}
                        {job.current && (
                          <span className="ml-3 inline-flex translate-y-[-3px] items-center gap-1.5 rounded-full bg-primary px-2.5 py-0.5 align-middle font-mono text-[10.5px] font-medium uppercase tracking-wider text-paper">
                            <span className="h-1.5 w-1.5 rounded-full bg-paper" /> Now
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-[15px] text-paper/65">{job.title}</span>
                    </span>
                    <span className="hidden font-mono text-[11.5px] uppercase tracking-[0.12em] text-paper/45 md:col-span-3 md:col-start-9 md:block">
                      {job.type}
                    </span>
                    <span
                      className={cn(
                        "col-start-2 row-span-2 row-start-1 grid h-10 w-10 place-items-center rounded-full border border-paper/20 transition-all md:col-span-1 md:col-start-12 md:row-span-1 md:justify-self-end",
                        isOpen ? "rotate-45 border-ochre bg-ochre text-ink" : "group-hover:border-paper/60"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-3 pb-9 md:ml-[25%] md:max-w-[50rem] md:pl-1">
                          {job.points.map((pt) => (
                            <li key={pt} className="flex gap-3 text-[15.5px] leading-relaxed text-paper/75">
                              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ochre" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
