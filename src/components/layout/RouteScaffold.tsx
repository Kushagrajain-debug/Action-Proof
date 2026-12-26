import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { APPROVED_TOOLS, type RouteMeta } from "@/types/domain";

interface RouteScaffoldProps {
  route: RouteMeta;
  dynamicParams?: Array<{ label: string; value: string }>;
  relatedLinks?: Array<{ label: string; href: string }>;
}

export function RouteScaffold({
  route,
  dynamicParams,
  relatedLinks,
}: RouteScaffoldProps) {
  const isLight = route.theme === "light";
  const pageNumber = String(route.index).padStart(2, "0");

  return (
    <section
      className={cn(
        "w-full",
        isLight ? "max-w-[1280px] mx-auto px-6 md:px-10 py-12" : "space-y-6"
      )}
    >
      <Card
        tone={isLight ? "light" : "dark"}
        hardShadow={isLight}
        className="p-6 md:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={isLight ? "NEUTRAL_LIGHT" : "NEUTRAL_DARK"}>
              PAGE {pageNumber} / 17
            </Badge>
            <Badge variant={isLight ? "NEUTRAL_LIGHT" : "DEMO_DATA"}>
              PHASE 1 SCAFFOLD
            </Badge>
            {route.consoleSection ? (
              <Badge variant="NEUTRAL_DARK">{route.consoleSection}</Badge>
            ) : null}
          </div>
          <span
            className={cn(
              "font-mono text-mono-xs tabular-nums",
              isLight ? "text-ink/70" : "text-secondary-text"
            )}
          >
            {route.path}
          </span>
        </div>

        <div className="space-y-2 max-w-3xl">
          <h1
            className={cn(
              "font-display text-headline-lg-mobile md:text-headline-lg font-bold",
              isLight ? "text-ink" : "text-primary-text"
            )}
          >
            {route.title}
          </h1>
          <p
            className={cn(
              "font-body text-body-md",
              isLight ? "text-ink/80" : "text-secondary-text"
            )}
          >
            {route.summary}
          </p>
        </div>

        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t",
            isLight ? "border-ink" : "border-border-grey"
          )}
        >
          <div className="space-y-1">
            <p
              className={cn(
                "font-mono text-mono-xs uppercase",
                isLight ? "text-ink/70" : "text-secondary-text"
              )}
            >
              Stitch Reference
            </p>
            <p
              className={cn(
                "font-mono text-mono-sm break-all",
                isLight ? "text-ink" : "text-primary-text"
              )}
            >
              {route.stitchExport}
            </p>
          </div>

          <div className="space-y-1">
            <p
              className={cn(
                "font-mono text-mono-xs uppercase",
                isLight ? "text-ink/70" : "text-secondary-text"
              )}
            >
              Theme Mode
            </p>
            <p
              className={cn(
                "font-body text-body-sm font-medium",
                isLight ? "text-ink" : "text-primary-text"
              )}
            >
              {isLight
                ? "Light Editorial (Paper / Ink)"
                : "Dark Operational (Deep Charcoal / Graphite)"}
            </p>
          </div>

          <div className="space-y-1">
            <p
              className={cn(
                "font-mono text-mono-xs uppercase",
                isLight ? "text-ink/70" : "text-secondary-text"
              )}
            >
              Status
            </p>
            <p
              className={cn(
                "font-body text-body-sm",
                isLight ? "text-ink/85" : "text-secondary-text"
              )}
            >
              {route.phaseNote}
            </p>
          </div>
        </div>

        {dynamicParams && dynamicParams.length > 0 ? (
          <div
            className={cn(
              "p-4 border rounded-sm space-y-2",
              isLight
                ? "bg-concrete border-ink"
                : "bg-secondary-graphite border-border-grey"
            )}
          >
            <p
              className={cn(
                "font-mono text-mono-xs uppercase",
                isLight ? "text-ink/70" : "text-secondary-text"
              )}
            >
              Dynamic Route Parameters
            </p>
            <div className="flex flex-wrap gap-4">
              {dynamicParams.map((param) => (
                <div key={param.label} className="font-mono text-mono-sm">
                  <span className={isLight ? "text-ink/70" : "text-secondary-text"}>
                    {param.label}:{" "}
                  </span>
                  <span className={isLight ? "text-ink font-medium" : "text-electric-yellow font-medium"}>
                    {param.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="DENY">DENY</Badge>
            <Badge variant="REQUIRE_APPROVAL">REQUIRE_APPROVAL</Badge>
            <Badge variant="ALLOW">ALLOW</Badge>
          </div>

          {relatedLinks && relatedLinks.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-1.5 font-label text-label-md border rounded-sm transition-colors duration-120",
                    isLight
                      ? "bg-electric-yellow text-ink border-ink hover:bg-paper"
                      : "bg-secondary-graphite text-primary-text border-border-grey hover:bg-graphite"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </Card>

      {!isLight ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {APPROVED_TOOLS.map((tool) => (
            <Card key={tool} tone="dark" className="p-4 space-y-1.5">
              <p className="font-mono text-mono-xs uppercase text-secondary-text">
                Approved Tool Scope
              </p>
              <p className="font-display text-title-md font-bold text-primary-text">
                {tool}
              </p>
              <p className="font-mono text-mono-xs text-secondary-text">
                INSUFFICIENT DATA
              </p>
            </Card>
          ))}
        </div>
      ) : null}
    </section>
  );
}
