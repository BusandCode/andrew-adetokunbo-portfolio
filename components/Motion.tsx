"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/** True once mounted for people who ask for less motion, so the first render matches the server's. */
function useCalm() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}

/** Drifts its children as they cross the screen. `amount` is the total travel in pixels. */
export function Parallax({ amount = 60, rotate = 0, className, children }: { amount?: number; rotate?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const y = useTransform(p, [0, 1], [amount / 2, -amount / 2]);
  const r = useTransform(p, [0, 0.5], [rotate, 0]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y, rotate: r }}>{children}</motion.div>
    </div>
  );
}

/** Leans towards the pointer, like a card held in the hand. */
export function Tilt({ max = 7, className, children }: { max?: number; className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  return (
    <motion.div
      className={className}
      style={{ rotateX: x, rotateY: y, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        y.set(((e.clientX - b.left) / b.width - 0.5) * max * 2);
        x.set((0.5 - (e.clientY - b.top) / b.height) * max * 2);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Letters climb out from behind a line, one after the other. */
export function Letters({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const calm = useCalm();
  if (calm) return <span className={className}>{text}</span>;
  return (
    <span className={cn("inline-block whitespace-nowrap", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="-mx-[0.12em] inline-flex overflow-hidden px-[0.12em] pb-[0.22em] -mb-[0.22em] pt-[0.1em] -mt-[0.1em]">
        {[...text].map((c, i) => (
          <motion.span key={i} className="inline-block whitespace-pre" initial={{ y: "125%", rotate: 14 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: delay + i * 0.05, ease }}>
            {c}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

function Word({ p, from, to, children }: { p: MotionValue<number>; from: number; to: number; children: string }) {
  return <motion.span style={{ opacity: useTransform(p, [from, to], [0.35, 1]) }}>{children} </motion.span>;
}

/** Words darken as the reader scrolls through them. */
export function ReadAlong({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.6"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {calm ? text : words.map((w, i) => <Word key={i} p={scrollYProgress} from={i / (words.length + 4)} to={(i + 4) / (words.length + 4)}>{w}</Word>)}
    </p>
  );
}

/** Counts up to the number in `value` ("10+") the first time it is seen. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!seen || reduce) return;
    const run = animate(0, parseInt(value, 10), { duration: 1.3, ease, onUpdate: (v) => setShown(value.replace(/\d+/, String(Math.round(v)))) });
    return () => run.stop();
  }, [seen, reduce, value]);
  return <span ref={ref} className="tabular-nums">{shown}</span>;
}

/** Thin bar at the top that fills as the page is read. */
export function ReadingBar({ color }: { color: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-1 origin-left" style={{ scaleX, backgroundColor: color }} />;
}
