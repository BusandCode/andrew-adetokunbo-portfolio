import { Adire } from "@/components/Adire";
import { CountUp } from "@/components/Motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const principles = [
  {
    title: "Build it well, build it right.",
    body: "Good software should be intuitive, fast and genuinely useful to the people who rely on it, not merely attractive in a Figma file.",
  },
  {
    title: "AI assists. I take ownership.",
    body: "I use Claude and ChatGPT to research, prototype and debug faster, but I remain fully responsible for, and understand, every line that goes into production.",
  },
  {
    title: "Steady growth, every day.",
    body: "I keep learning and keep delivering, working hand in hand with founders, designers and fellow developers.",
  },
];

const stats = [
  { value: "4", label: "Mobile apps built and shipped" },
  { value: "10+", label: "Admin roles behind one RBAC system" },
  { value: "5", label: "Products featured below" },
  { value: "3", label: "Payment & KYC providers integrated" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          index="01"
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
              I like owning a product <span className="text-ink">end to end</span>. On Clune and Hemera, both for
              Silver Group, I was the only engineer, handling everything from the first database table to the
              finished apps.
            </p>
            <p>
              These days I am building an <span className="text-ink">AI-powered career-guidance platform</span>{" "}
              that recommends paths to individuals and helps recruiters test candidates.
            </p>
            <p>
              A normal week might include turning a Figma file into working screens, connecting a payment
              provider, tracking down a stubborn production bug and sending an update to users&apos; phones.
            </p>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-paper p-6 sm:p-8">
              <p className="display text-[48px] leading-none sm:text-[64px]">
                <CountUp value={s.value} />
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
