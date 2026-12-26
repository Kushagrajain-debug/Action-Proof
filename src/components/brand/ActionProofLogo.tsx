import { cn } from "@/lib/cn";

interface ActionProofLogoProps {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function ActionProofLogo({
  tone = "light",
  compact = false,
  className,
}: ActionProofLogoProps) {
  const textColor = tone === "dark" ? "text-primary-text" : "text-ink";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        className={cn(compact ? "h-6 w-6" : "h-7 w-7", "shrink-0", textColor)}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M16 2V11M16 21V30"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path d="M6 16H13" stroke="#E64B27" strokeWidth="2.5" />
        <rect
          x="13"
          y="12"
          width="6"
          height="8"
          fill="#E64B27"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M19 16H26"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="2 2"
        />
      </svg>
      <span
        className={cn(
          "font-display font-bold uppercase tracking-tight",
          compact ? "text-base" : "text-lg",
          textColor
        )}
      >
        ACTIONPROOF
      </span>
    </span>
  );
}
