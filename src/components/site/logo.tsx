import Image from "next/image";
import { cn } from "@/lib/utils";

// Real brand mark supplied by the client (public/brand/logo-mark.png,
// cropped from their source render with the white backdrop keyed out).
const MARK_ASPECT = 467 / 521;

export function Logo({
  className,
  markClassName = "h-11 sm:h-16 lg:h-14 min-[87.5rem]:h-20",
  wordmarkColor = "text-brand-black",
  accentColor = "text-burnt-orange",
  showWordmark = true,
  priority = false,
}: {
  className?: string;
  markClassName?: string;
  wordmarkColor?: string;
  accentColor?: string;
  showWordmark?: boolean;
  priority?: boolean;
}) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2 sm:gap-3", className)}>
      <Image
        src="/brand/logo-mark.png"
        alt="HEIDIZ Essentialz"
        width={Math.round(521 * MARK_ASPECT)}
        height={521}
        priority={priority}
        // The rose-gold mark is pale against the ivory header; a soft shadow
        // lifts it off the background so it reads at a glance.
        className={cn(
          "w-auto object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]",
          markClassName,
        )}
      />
      {showWordmark && (
        <span className="flex flex-col gap-0.5 leading-none sm:gap-1">
          <span
            className={cn(
              "font-display text-[1.15rem] font-bold tracking-[0.12em] sm:text-4xl lg:text-2xl min-[87.5rem]:text-[2.75rem]",
              wordmarkColor,
            )}
          >
            HEIDIZ
          </span>
          <span
            className={cn(
              "text-[0.5rem] font-bold tracking-luxury sm:text-sm lg:text-[0.6rem] min-[87.5rem]:text-sm",
              accentColor,
            )}
          >
            ESSENTIALZ
          </span>
        </span>
      )}
    </span>
  );
}
