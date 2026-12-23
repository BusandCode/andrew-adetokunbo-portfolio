import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Adire } from "@/components/Adire";
import { BrowserFrame, PhoneFrame } from "@/components/Frames";
import { Letters, Parallax, ReadAlong, ReadingBar, Tilt } from "@/components/Motion";
import Navbar from "@/components/Navbar";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  const title = `${p.name}: ${p.tagline} — Andrew Adetokunbo`;
  return { title, description: p.description, openGraph: { title, description: p.description, images: [p.cover.src] } };
}

export default function CaseStudyPage({ params }: Props) {
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const { study, theme } = p;

  return (
    <>
      <ReadingBar color="#D99A1E" />
      <Navbar solid />
      <main>
        <header className="relative overflow-hidden pb-[26vw] pt-32 sm:pt-40 lg:pb-[300px]" style={{ backgroundColor: theme.bg, color: theme.fg }}>
          <Adire variant={theme.pattern} color={theme.fg} size={56} strokeWidth={1.1} className="adire-drift opacity-[0.12]" />
          <div className="container relative">
            <Link href="/#work" className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-semibold opacity-90 hover:underline">
              <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
            </Link>
            <h1 className="mt-4 font-serif text-[84px] italic leading-[0.95] tracking-[-0.03em] sm:text-[150px] lg:text-[190px]">
              <Letters text={p.name} />
            </h1>
            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <p className="display text-[27px] leading-[1.15] sm:text-[34px] lg:col-span-6">{p.tagline}</p>
              <div className="lg:col-span-6">
                <p className="max-w-[34rem] text-[17.5px] leading-relaxed opacity-90">{p.description}</p>
                <ProjectLinks project={p} dark className="mt-7" />
              </div>
            </div>
          </div>
        </header>

        <div className="container relative -mt-[20vw] lg:-mt-[240px]">
          <Reveal now delay={0.25} y={140}>
            <Tilt max={3}>
              <BrowserFrame shot={p.cover} priority sizes="(min-width: 1200px) 1136px, 94vw" />
              <Parallax amount={110} rotate={8} className="absolute -bottom-[9%] right-[4%] w-[21%]">
                <PhoneFrame shot={p.phone} sizes="(min-width: 1200px) 240px, 22vw" />
              </Parallax>
            </Tilt>
          </Reveal>
        </div>

        <section className="container pt-28 sm:pt-40">
          <dl className="grid gap-x-10 gap-y-6 border-t border-ink/15 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["My part", study.role],
              ["Status", study.status],
              ["Made up of", p.platforms.join(", ")],
              ["Built with", p.stack.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[14px] text-ink-soft">{k}</dt>
                <dd className="mt-1.5 text-[16px] font-semibold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-24 grid gap-6 sm:mt-32 lg:grid-cols-12">
            <h2 className="text-[20px] font-semibold tracking-tight text-primary lg:col-span-3 lg:pt-3">What it solves</h2>
            <ReadAlong text={study.problem} className="display text-[28px] leading-[1.22] !tracking-[-0.02em] sm:text-[40px] lg:col-span-9" />
          </div>
        </section>

        <section className="container space-y-24 py-28 sm:space-y-36 sm:py-40" aria-label="How it works">
          {study.parts.map((part, k) => {
            const phones = part.shots.every((s) => s.phone);
            return (
              <article key={part.title}>
                <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-10">
                  <h2 className="display text-[32px] leading-[1.05] sm:text-[46px] lg:col-span-6">{part.title}</h2>
                  <p className="max-w-[36rem] text-[17.5px] leading-relaxed text-ink-soft lg:col-span-6 lg:pt-2">{part.body}</p>
                </Reveal>
                <div className="relative mt-10 overflow-hidden rounded-xl" style={{ backgroundColor: theme.bg }}>
                  <Adire variant={theme.pattern} color={theme.fg} size={64} strokeWidth={1.1} className="opacity-[0.12]" />
                  {phones ? (
                    <div className="relative mx-auto grid max-w-[860px] grid-cols-3 gap-[4%] px-[4%] py-[8%]">
                      {part.shots.map((s, n) => (
                        <Reveal key={s.src} y={120} delay={n * 0.12} className={cn(n === 1 && "mt-[14%]")}>
                          <Tilt>
                            <PhoneFrame shot={s} sizes="(min-width: 860px) 250px, 30vw" />
                          </Tilt>
                        </Reveal>
                      ))}
                    </div>
                  ) : (
                    <div className={cn("relative grid gap-[3vw] p-[5%] lg:gap-8", part.shots.length > 1 && "sm:grid-cols-2")}>
                      {part.shots.map((s, n) => (
                        <Parallax key={s.src} amount={n ? 70 : 30} rotate={part.shots.length > 1 ? 0 : k % 2 ? 2.5 : -2.5}>
                          <BrowserFrame shot={s} sizes={part.shots.length > 1 ? "(min-width: 1200px) 520px, 90vw" : "(min-width: 1200px) 1030px, 90vw"} />
                        </Parallax>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        <section className="relative overflow-hidden bg-adire py-24 text-paper sm:py-32">
          <Adire variant="rings" color="#F5F0E6" size={72} strokeWidth={1} className="opacity-[0.05]" />
          <div className="container relative grid gap-10 lg:grid-cols-12">
            <h2 className="display text-[40px] leading-none sm:text-[60px] lg:col-span-4">The result</h2>
            <div className="lg:col-span-8">
              <ul>
                {study.results.map((r, n) => (
                  <li key={r} className="border-t border-line-dark py-6 first:border-0 first:pt-1">
                    <Reveal delay={n * 0.08} className="text-[21px] font-medium leading-snug tracking-tight sm:text-[26px]">
                      {r}
                    </Reveal>
                  </li>
                ))}
              </ul>
              {study.next && (
                <p className="mt-4 text-[17px] text-paper/80">
                  <span className="font-semibold text-ochre">Coming next:</span> {study.next}
                </p>
              )}
              <ProjectLinks project={p} dark className="mt-10" />
            </div>
          </div>
        </section>

        <Link href={`/work/${next.slug}`} className="group relative block overflow-hidden py-20 sm:py-28" style={{ backgroundColor: next.theme.bg, color: next.theme.fg }}>
          <Adire variant={next.theme.pattern} color={next.theme.fg} size={64} strokeWidth={1.2} className="opacity-[0.14] transition-transform duration-[1.2s] group-hover:scale-125" />
          <span className="container relative flex items-end justify-between gap-6">
            <span>
              <span className="block text-[16px] font-semibold opacity-90">Next project</span>
              <span className="mt-2 block font-serif text-[64px] italic leading-none tracking-[-0.02em] sm:text-[120px]">{next.name}</span>
            </span>
            <ArrowRight className="mb-3 h-10 w-10 shrink-0 transition-transform duration-500 group-hover:translate-x-3 sm:h-16 sm:w-16" aria-hidden />
          </span>
        </Link>
      </main>
    </>
  );
}
