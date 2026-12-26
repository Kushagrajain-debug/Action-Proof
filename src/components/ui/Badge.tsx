import { cn } from "@/lib/cn";
import type { PolicyDecision } from "@/types/domain";

export type BadgeVariant =
  | PolicyDecision
  | "DEMO_DATA"
  | "INSUFFICIENT_DATA"
  | "NEUTRAL_LIGHT"
  | "NEUTRAL_DARK";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  ALLOW: "bg-allow-container text-on-allow-container border-allow/40",
  DENY: "bg-deny-container text-on-deny-container border-deny/40",
  REQUIRE_APPROVAL:
    "bg-require-approval-container text-on-require-approval-container border-require-approval/40",
  DEMO_DATA: "bg-graphite text-electric-yellow border-border-grey",
  INSUFFICIENT_DATA: "bg-secondary-graphite text-secondary-text border-border-grey",
  NEUTRAL_LIGHT: "bg-concrete text-on-concrete border-ink",
  NEUTRAL_DARK: "bg-secondary-graphite text-primary-text border-border-grey",
};

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 border font-mono text-mono-xs font-medium uppercase whitespace-nowrap rounded-sm",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
