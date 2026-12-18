"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { Adire } from "@/components/Adire";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const up = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } };

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pb-24">
      <div className="container">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p {...up(0)} className="eyebrow flex flex-wrap items-center gap-3 text-ink-faint">
              <span className="rounded-full border border-primary/25 bg-primary-light px-3 py-1 text-primary">
                Ẹ kú àbọ̀ — welcome
              </span>
              <span>Software Engineer @ Salesplat</span>
            </motion.p>

            <motion.h1
              {...up(0.08)}
              className="display mt-7 text-[46px] leading-[0.95] sm:text-[72px] lg:text-[88px]"
            >
              I build web &amp; mobile products that{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-primary">just work</span>
              <span className="text-ochre">.</span>
            </motion.h1>

            <motion.p {...up(0.16)} className="mt-7 max-w-[34rem] text-[17.5px] leading-relaxed text-ink-soft">
              Frontend &amp; mobile engineer from Ondo, Nigeria. I turn Figma into fast, responsive
              interfaces with React, Next.js and React Native — and build the Node.js/NestJS APIs and
              PostgreSQL databases behind them.
            </motion.p>

            <motion.div {...up(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex h-[52px] items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-semibold text-paper transition-colors hover:bg-primary-dark"
              >
                See the work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="group inline-flex h-[52px] items-center gap-2 rounded-full border border-ink/15 px-7 text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                Oya, let&apos;s talk
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="/Andrew_Adetokunbo_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center gap-2 px-3 text-[14.5px] font-semibold text-ink-soft underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            {...(reduce
              ? {}
              : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1, delay: 0.1, ease } })}
            className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mr-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-adire">
              <Adire variant="rings" color="#3A4A8C" size={56} className="opacity-70" />
              <div className="absolute inset-3 overflow-hidden rounded-[20px]">
                <Image
                  src="/busandcode.jpeg"
                  alt="Portrait of Andrew Adetokunbo"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover grayscale contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-adire-deep/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 text-paper">
                  <div>
                    <p className="text-[15px] font-semibold">Andrew Adetokunbo</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/70">
                      Frontend &amp; Mobile
                    </p>
                  </div>
                  <span className="rounded-full bg-paper/15 px-3 py-1 font-mono text-[10.5px] backdrop-blur">
                    🇳🇬 Ondo, NG
                  </span>
                </div>
              </div>
            </div>

            {/* Rotating badge */}
            <div className="absolute -left-8 -top-8 hidden h-32 w-32 sm:block lg:-left-14">
              <div className="relative h-full w-full rounded-full bg-ochre text-ink shadow-[0_14px_30px_-14px_rgba(21,18,14,0.5)]">
                <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
                  <defs>
                    <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                  </defs>
                  <text className="fill-ink font-mono text-[9.6px] font-medium uppercase tracking-[0.2em]">
                    <textPath href="#badge-circle">Made in Ondo • Built for anywhere •</textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 grid place-items-center font-serif text-[30px] italic">A.</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Facts strip */}
        <motion.dl
          {...up(0.32)}
          className="mt-16 grid grid-cols-2 border-t border-ink/15 sm:grid-cols-4 lg:mt-24"
        >
          {[
            ["Now", "Salesplat — AI career guidance"],
            ["Focus", "React · React Native · TypeScript"],
            ["Shipped", "5 products · 4 mobile apps"],
            ["Based in", "Ondo, Nigeria (WAT)"],
          ].map(([k, v], i) => (
            <div
              key={k}
              className={`border-ink/15 py-5 pr-4 ${i % 2 === 1 ? "pl-4 sm:pl-5" : ""} ${i > 0 ? "sm:border-l sm:pl-5" : ""} ${i === 1 ? "border-l" : ""} ${i === 3 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""}`}
            >
              <dt className="eyebrow text-ink-faint">{k}</dt>
              <dd className="mt-2 text-[14.5px] font-medium leading-snug text-ink">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
