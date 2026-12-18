import { Adire } from "@/components/Adire";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const principles = [
  {
    title: "Make e work, make e fine.",
    gloss: "Make it work, make it beautiful.",
    body: "Software should be intuitive, fast and genuinely useful — not just pretty in a Figma file.",
  },
  {
    title: "AI na tool, I own the system.",
    gloss: "AI is a tool; I own the system.",
    body: "I use Claude and ChatGPT to research, prototype and debug faster — and I still understand every line that ships.",
  },
  {
    title: "Small small, every day.",
    gloss: "Little by little, every day.",
    body: "Always learning, always shipping — alongside founders, designers and other developers.",
  },
];

const stats = [
  { value: "4", label: "Mobile apps built and shipped" },
  { value: "10+", label: "Admin roles behind one RBAC system" },
  { value: "1", label: "Engineer on Clune's entire stack" },
  { value: "3", label: "Payment & KYC providers integrated" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="01"
          yoruba="Nípa mi"
          english="About"
          title={
            <>
              Engineer by trade,{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-primary">builder by habit.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-10">
          <div className="hidden md:col-span-4 md:block" />
          <Reveal className="space-y-5 text-[17px] leading-relaxed text-ink-soft md:col-span-8 lg:col-span-7">
            <p>
              I&apos;m a software engineer focused on frontend and mobile development. I build web and
              mobile products with <span className="text-ink">React, Next.js, React Native (Expo) and
              TypeScript</span>, and develop the Node.js/NestJS APIs and PostgreSQL databases behind
              them.
            </p>
            <p>
              Right now I&apos;m a Software Engineer at <span className="text-ink">Salesplat</span>,
              building an AI-powered career-guidance and skill-assessment platform. Before that I was
              the only engineer on Clune — from the first database table to the app-store release.
            </p>
            <p>
              Day to day, I turn Figma designs into clean, responsive interfaces, manage state and data
              with TanStack Query and Zustand, integrate payments and KYC, ship mobile releases with EAS
              Build and OTA updates, and chase bugs across the stack until they&apos;re gone.
            </p>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-paper p-6 sm:p-8">
              <p className="display text-[48px] leading-none sm:text-[64px]">
                {s.value}
                <span className="text-primary">.</span>
              </p>
              <p className="mt-3 max-w-[14rem] text-[14px] leading-snug text-ink-soft">{s.label}</p>
            </Reveal>
          ))}
        </div>

        {/* Principles */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-lg bg-adire p-7 text-paper">
                <Adire
                  variant={(["eleko", "rings", "zigzag"] as const)[i]}
                  color="#F5F0E6"
                  size={40}
                  strokeWidth={1.1}
                  className="opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.14]"
                />
                <div className="relative">
                  <span className="font-mono text-[11.5px] text-ochre">0{i + 1}</span>
                  <h3 className="mt-6 font-serif text-[30px] italic leading-[1.05]">{p.title}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/45">{p.gloss}</p>
                  <p className="mt-6 text-[15px] leading-relaxed text-paper/75">{p.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
