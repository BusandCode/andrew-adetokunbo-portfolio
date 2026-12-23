import Image from "next/image";
import type { Shot } from "@/lib/data";
import { cn } from "@/lib/utils";

/** A desktop screenshot in a plain browser window. */
export function BrowserFrame({ shot, sizes, priority, className }: { shot: Shot; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-lg bg-[#2A2622] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.55)]", className)}>
      <div className="flex h-6 items-center gap-1.5 px-3 sm:h-7" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-full bg-paper/30" />
        ))}
      </div>
      <Image src={shot.src} alt={shot.alt} width={1800} height={1125} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

/** A phone screenshot in a phone body. */
export function PhoneFrame({ shot, sizes, className }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <div className={cn("rounded-[13%/6%] bg-[#0B0A09] p-[2.6%] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/20", className)}>
      <Image src={shot.src} alt={shot.alt} width={780} height={1688} sizes={sizes} className="block h-auto w-full rounded-[11%/5%]" />
    </div>
  );
}
