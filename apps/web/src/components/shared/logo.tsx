import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "dark",
  compact = false,
}: {
  className?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="OruDrive home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-[11px] bg-linear-to-br from-brand-400 to-brand-600 shadow-[0_6px_14px_-8px_rgba(255,196,0,0.9)] transition-transform duration-300 group-hover:-rotate-6">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path
            clipRule="evenodd"
            d="M6 3.5h6.2C17.6 3.5 21 7 21 12s-3.4 8.5-8.8 8.5H6V3.5Zm5 4.2v8.6h1.2c2.6 0 4.3-1.7 4.3-4.3s-1.7-4.3-4.3-4.3H11Z"
            fill="#242424"
            fillRule="evenodd"
          />
        </svg>
      </span>
      {!compact && (
        <span
          className={cn(
            "font-display text-[21px] font-extrabold leading-none tracking-[-0.03em]",
            tone === "dark" ? "text-forest" : "text-white",
          )}
        >
          Oru<span className={tone === "dark" ? "text-brand-600" : "text-brand-300"}>Drive</span>
        </span>
      )}
    </Link>
  );
}
