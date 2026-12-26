import { cn } from "@/lib/cn";

export type CardTone = "light" | "concrete" | "dark" | "dark-elevated";

const TONE_CLASSES: Record<CardTone, string> = {
  light: "bg-paper text-on-paper border-2 border-ink",
  concrete: "bg-concrete text-on-concrete border border-ink",
  dark: "bg-graphite text-on-graphite border border-border-grey",
  "dark-elevated":
    "bg-secondary-graphite text-on-secondary-graphite border border-border-grey",
};

interface CardProps {
  tone?: CardTone;
  hardShadow?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Card({
  tone = "dark",
  hardShadow = false,
  className,
  children,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-sm",
        TONE_CLASSES[tone],
        hardShadow && "shadow-hard-ink",
        className
      )}
    >
      {children}
    </div>
  );
}
