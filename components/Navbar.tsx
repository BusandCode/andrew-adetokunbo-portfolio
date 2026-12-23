"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LocalTime } from "@/components/LocalTime";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#stack", label: "Stack" },
];

export default function Navbar({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={cn(
          "mx-auto flex h-14 max-w-[1200px] items-center justify-between rounded-full border px-3 pl-5 transition-all duration-300",
          solid || scrolled || open
            ? "border-ink/10 bg-paper/85 shadow-[0_10px_30px_-18px_rgba(21,18,14,0.35)] backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <a href="/#home" className="group flex items-center gap-2.5" aria-label="Andrew Adetokunbo — home">
          <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-adire text-[13px] font-bold text-paper">
            A
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-tl-full bg-primary" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            Andrew<span className="font-serif text-[17px] italic text-primary"> Adetokunbo</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[14px] font-medium text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <span className="flex items-center gap-2 font-mono text-[11.5px] text-ink-faint">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <LocalTime />
          </span>
          <a
            href="/#contact"
            className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-5 text-[13.5px] font-semibold text-paper transition-colors hover:bg-primary"
          >
            Contact me
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper md:hidden"
        >
          {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-lg border border-ink/10 bg-paper/95 p-3 shadow-xl backdrop-blur-md md:hidden"
          >
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between rounded-md px-3 py-3 text-[22px] font-semibold tracking-tight text-ink hover:bg-ink/5"
              >
                {l.label}
                <span className="font-mono text-[11px] text-ink-faint">0{i + 1}</span>
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-semibold text-paper"
            >
              Contact me <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-center font-mono text-[11px] text-ink-faint">
              My local time: <LocalTime />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
