import { useId } from "react";
import { cn } from "@/lib/utils";

export type AdireVariant = "rings" | "eleko" | "zigzag" | "sun" | "lattice";

/**
 * Repeating motifs inspired by adire — the indigo resist-dyed cloth of the
 * Yoruba people (Abeokuta, Ibadan, Osogbo). Rendered as an SVG <pattern>
 * so it stays crisp and costs no image requests.
 */
export function Adire({
  variant = "rings",
  color = "currentColor",
  size = 48,
  strokeWidth = 1.4,
  className,
}: {
  variant?: AdireVariant;
  color?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const id = `adire-${useId().replace(/:/g, "")}`;
  const s = size;
  const h = s / 2;

  const motifs: Record<AdireVariant, React.ReactNode> = {
    rings: (
      <>
        <circle cx={h} cy={h} r={s * 0.12} />
        <circle cx={h} cy={h} r={s * 0.24} />
        <circle cx={h} cy={h} r={s * 0.36} strokeDasharray={`${s * 0.04} ${s * 0.05}`} />
        <circle cx={0} cy={0} r={s * 0.05} fill={color} />
        <circle cx={s} cy={s} r={s * 0.05} fill={color} />
        <circle cx={s} cy={0} r={s * 0.05} fill={color} />
        <circle cx={0} cy={s} r={s * 0.05} fill={color} />
      </>
    ),
    eleko: (
      <>
        <rect x={s * 0.14} y={s * 0.14} width={s * 0.72} height={s * 0.72} />
        <path d={`M${h} ${s * 0.14} V${s * 0.86} M${s * 0.14} ${h} H${s * 0.86}`} />
        <circle cx={s * 0.32} cy={s * 0.32} r={s * 0.05} fill={color} />
        <circle cx={s * 0.68} cy={s * 0.32} r={s * 0.05} fill={color} />
        <circle cx={s * 0.32} cy={s * 0.68} r={s * 0.05} fill={color} />
        <circle cx={s * 0.68} cy={s * 0.68} r={s * 0.05} fill={color} />
      </>
    ),
    zigzag: (
      <>
        <path d={`M0 ${s * 0.3} L${s * 0.25} ${s * 0.12} L${h} ${s * 0.3} L${s * 0.75} ${s * 0.12} L${s} ${s * 0.3}`} />
        <path d={`M0 ${s * 0.62} L${s * 0.25} ${s * 0.44} L${h} ${s * 0.62} L${s * 0.75} ${s * 0.44} L${s} ${s * 0.62}`} />
        <circle cx={s * 0.25} cy={s * 0.84} r={s * 0.045} fill={color} />
        <circle cx={s * 0.75} cy={s * 0.84} r={s * 0.045} fill={color} />
      </>
    ),
    sun: (
      <>
        <circle cx={h} cy={h} r={s * 0.14} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={h + Math.cos(a) * s * 0.2}
              y1={h + Math.sin(a) * s * 0.2}
              x2={h + Math.cos(a) * s * 0.34}
              y2={h + Math.sin(a) * s * 0.34}
            />
          );
        })}
        <circle cx={h} cy={h} r={s * 0.04} fill={color} />
      </>
    ),
    lattice: (
      <>
        <path d={`M0 0 L${s} ${s} M${s} 0 L0 ${s}`} />
        <circle cx={h} cy={h} r={s * 0.1} />
        <circle cx={h} cy={0} r={s * 0.04} fill={color} />
        <circle cx={h} cy={s} r={s * 0.04} fill={color} />
        <circle cx={0} cy={h} r={s * 0.04} fill={color} />
        <circle cx={s} cy={h} r={s * 0.04} fill={color} />
      </>
    ),
  };

  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
            {motifs[variant]}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
