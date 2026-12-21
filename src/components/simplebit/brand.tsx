import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" fill="none" className="size-7">
        <path d="M9 14h19l-5-5M31 26H12l5 5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("inline-flex items-center gap-3 rounded-lg font-sans", className)} aria-label="Simplebit home">
      <BrandMark />
      <span className="text-[1.45rem] font-extrabold tracking-[-0.055em]">simplebit</span>
    </a>
  );
}
