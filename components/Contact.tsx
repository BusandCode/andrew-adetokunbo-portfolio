"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Linkedin, Loader2, Mail, MapPin } from "lucide-react";
import { Adire } from "@/components/Adire";
import { Reveal } from "@/components/Reveal";
import { contactSchema, projectTypes, type ContactValues } from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

const EMAIL = "adetokunboandrew2@gmail.com";

const field =
  "w-full rounded-md border border-ink/15 bg-white/70 px-4 text-[15px] text-ink placeholder:text-ink/35 outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [sentTo, setSentTo] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const projectType = watch("projectType");

  async function onSubmit(values: ContactValues) {
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSentTo(values.name.split(" ")[0]);
      setStatus("sent");
      reset();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink pt-24 text-paper sm:pt-32">
      <Adire variant="sun" color="#D99A1E" size={84} strokeWidth={1} className="opacity-[0.06]" />

      <div className="container relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-paper/60">
                <span className="text-ochre">05</span>
                <span className="h-px w-8 bg-paper/25" />
                <span>
                  Ẹ jẹ́ ká sọ̀rọ̀ <span className="opacity-60">· Let&apos;s talk</span>
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display mt-7 text-[44px] leading-[0.98] sm:text-[68px]">
                You get project?{" "}
                <span className="font-serif font-normal italic tracking-[-0.02em] text-ochre">
                  Oya, make we build am.
                </span>
              </h2>
              <p className="mt-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-paper/40">
                Got a project? Come, let&apos;s build it.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-[17px] leading-relaxed text-paper/70">
                Founder, startup or team — if you want to build a new product, improve an existing one
                or turn an idea into something people can use, send a message. I reply within 24 hours.
                No wahala.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-10 divide-y divide-line-dark border-y border-line-dark">
                {[
                  { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
                  { icon: Github, label: "github.com/BusandCode", href: "https://github.com/BusandCode" },
                  {
                    icon: Linkedin,
                    label: "linkedin.com/in/andrew-adetokunbo",
                    href: "https://www.linkedin.com/in/andrew-adetokunbo/",
                  },
                ].map(({ icon: Icon, label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-4 text-[15px] font-medium transition-colors hover:text-ochre"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 text-paper/50 group-hover:text-ochre" />
                        <span className="truncate">{label}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-3 py-4 text-[15px] text-paper/60">
                  <MapPin className="h-4 w-4 text-paper/50" /> Ondo, Nigeria — working with teams anywhere
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative rounded-xl bg-paper p-6 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:p-9">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[460px] flex-col items-start justify-center"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-paper">
                      <Check className="h-6 w-6" />
                    </span>
                    <h3 className="display mt-6 text-[36px] leading-none">
                      E don land<span className="text-primary">!</span>
                    </h3>
                    <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-ink-soft">
                      Thank you{sentTo ? `, ${sentTo}` : ""} — your message is in my inbox. I&apos;ll get
                      back to you within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-8 text-[14px] font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block text-[13px] font-semibold">Your name</span>
                        <input className={cn(field, "h-12")} placeholder="Chiamaka Okafor" autoComplete="name" {...register("name")} />
                        {errors.name && <span className="mt-1.5 block text-[12.5px] text-clay">{errors.name.message}</span>}
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-[13px] font-semibold">Email</span>
                        <input
                          className={cn(field, "h-12")}
                          type="email"
                          placeholder="you@company.com"
                          autoComplete="email"
                          {...register("email")}
                        />
                        {errors.email && <span className="mt-1.5 block text-[12.5px] text-clay">{errors.email.message}</span>}
                      </label>
                    </div>

                    <fieldset>
                      <legend className="mb-2 block text-[13px] font-semibold">
                        What are you building? <span className="font-normal text-ink-faint">(optional)</span>
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((t) => {
                          const active = projectType === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setValue("projectType", active ? undefined : t)}
                              className={cn(
                                "rounded-full border px-4 py-2 text-[13.5px] font-medium transition-colors",
                                active
                                  ? "border-ink bg-ink text-paper"
                                  : "border-ink/15 bg-white/60 text-ink hover:border-ink/40"
                              )}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <label className="block">
                      <span className="mb-2 block text-[13px] font-semibold">Tell me about it</span>
                      <textarea
                        className={cn(field, "min-h-[150px] resize-y py-3")}
                        placeholder="What's the idea, who is it for, and when do you want to launch?"
                        {...register("message")}
                      />
                      {errors.message && <span className="mt-1.5 block text-[12.5px] text-clay">{errors.message.message}</span>}
                    </label>

                    {/* Honeypot */}
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden
                      className="absolute left-[-9999px] h-0 w-0 opacity-0"
                      {...register("company")}
                    />

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-[15px] font-semibold text-paper transition-colors hover:bg-primary-dark disabled:opacity-70"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                          </>
                        ) : (
                          <>
                            Send message
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>
                      <p className="text-[12.5px] text-ink-faint">Replies within 24 hours.</p>
                    </div>

                    {status === "error" && (
                      <p role="alert" className="rounded-md border border-clay/30 bg-clay/10 px-4 py-3 text-[14px] text-clay">
                        {errorMsg} Please email me directly at{" "}
                        <a href={`mailto:${EMAIL}`} className="font-semibold underline underline-offset-2">
                          {EMAIL}
                        </a>
                        .
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Footer */}
        <footer className="mt-24 border-t border-line-dark pb-10 pt-10 sm:mt-32">
          <p
            aria-hidden
            className="select-none font-serif text-[18vw] italic leading-[0.8] tracking-[-0.04em] text-paper/[0.07] lg:text-[200px]"
          >
            Adetokunbo.
          </p>
          <div className="mt-10 flex flex-col gap-4 font-mono text-[11.5px] uppercase tracking-[0.12em] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} BusandCode · Andrew Adetokunbo</span>
            <span>Made with care in Ondo, Nigeria 🇳🇬</span>
            <a href="#home" className="transition-colors hover:text-ochre">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
