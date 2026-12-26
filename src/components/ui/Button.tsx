import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary-light"
  | "secondary-light"
  | "accent-yellow"
  | "primary-dark"
  | "secondary-dark";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  "primary-light":
    "bg-ink text-paper border-2 border-ink hover:bg-signal-orange hover:text-on-signal-orange",
  "secondary-light":
    "bg-paper text-ink border-2 border-ink hover:bg-concrete",
  "accent-yellow":
    "bg-electric-yellow text-ink border border-ink hover:bg-paper",
  "primary-dark":
    "bg-signal-orange text-on-signal-orange border border-signal-orange hover:bg-electric-yellow hover:text-ink hover:border-electric-yellow",
  "secondary-dark":
    "bg-graphite text-primary-text border border-border-grey hover:bg-secondary-graphite",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary-light",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-4 py-2 font-label text-label-md font-semibold transition-colors duration-120 rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
}
