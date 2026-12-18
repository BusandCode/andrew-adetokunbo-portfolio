const items = [
  "React",
  "React Native",
  "TypeScript",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "Paystack",
  "Flutterwave",
  "Supabase",
  "Expo · EAS",
  "Socket.IO",
  "Figma → code",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-ink bg-ink py-5 text-paper" aria-hidden>
      <div className="flex w-max animate-marquee items-center">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-7 text-[22px] font-medium tracking-tight sm:text-[28px]">{item}</span>
            <span className="text-[16px] text-ochre">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
