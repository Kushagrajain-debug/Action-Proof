import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { APP_ROUTES } from "@/lib/routes";
import { APPROVED_TOOLS } from "@/types/domain";

export const metadata: Metadata = {
  title: "ActionProof — Let AI Act. Within Your Rules.",
};

export default function LandingPage() {
  return (
    <div className="bg-paper text-ink">
      {/* Hero section */}
      <section className="border-b-2 border-ink">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="NEUTRAL_LIGHT">01 · PUBLIC EDITORIAL</Badge>
              <Badge variant="NEUTRAL_LIGHT">FAIL-CLOSED ACTION GATE</Badge>
            </div>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl font-bold uppercase text-ink">
              AI CAN ACT.
              <br />
              YOU SET THE LIMITS.
            </h1>
            <p className="font-body text-body-lg text-ink/85 max-w-2xl">
              ActionProof evaluates every AI agent tool call against
              deterministic policies before execution—returning{" "}
              <span className="font-mono font-medium">ALLOW</span>,{" "}
              <span className="font-mono font-medium">DENY</span>, or{" "}
              <span className="font-mono font-medium">REQUIRE_APPROVAL</span>{" "}
              with traceable audit records.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/register"
                className="px-5 py-3 bg-ink text-paper border-2 border-ink font-label text-label-lg hover:bg-signal-orange hover:text-on-signal-orange transition-colors rounded-sm shadow-hard-ink"
              >
                Get Started
              </Link>
              <Link
                href="/console"
                className="px-5 py-3 bg-electric-yellow text-ink border-2 border-ink font-label text-label-lg hover:bg-paper transition-colors rounded-sm"
              >
                Explore Console Shell
              </Link>
            </div>
          </div>

          <Card tone="light" hardShadow className="lg:col-span-5 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-ink pb-3">
              <span className="font-mono text-mono-xs uppercase text-ink">
                ACTION GATE · PRECEDENCE
              </span>
              <Badge variant="NEUTRAL_LIGHT">DEMO DATA</Badge>
            </div>
            <ol className="space-y-3 font-mono text-mono-sm">
              <li className="flex items-center justify-between gap-2 p-2.5 bg-deny-container text-on-deny-container border border-ink/20 rounded-sm">
                <span>01. DENY</span>
                <span className="text-mono-xs">Highest priority</span>
              </li>
              <li className="flex items-center justify-between gap-2 p-2.5 bg-require-approval-container text-on-require-approval-container border border-ink/20 rounded-sm">
                <span>02. REQUIRE_APPROVAL</span>
                <span className="text-mono-xs">Human review gate</span>
              </li>
              <li className="flex items-center justify-between gap-2 p-2.5 bg-allow-container text-on-allow-container border border-ink/20 rounded-sm">
                <span>03. ALLOW</span>
                <span className="text-mono-xs">Permitted within scope</span>
              </li>
            </ol>
            <p className="font-body text-body-sm text-ink/80">
              Unmatched actions default to <span className="font-mono font-medium">DENY</span> (fail closed).
            </p>
          </Card>
        </div>
      </section>

      {/* Core architectural anchors */}
      <section
        id="action-gate"
        className="border-b-2 border-ink bg-concrete/45"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div id="policy-model" className="space-y-2 border-l-2 border-ink pl-4">
            <p className="font-mono text-mono-xs uppercase text-ink/70">01</p>
            <h2 className="font-display text-headline-md font-bold">
              Deterministic Policy Model
            </h2>
            <p className="font-body text-body-sm text-ink/80">
              Rules evaluate explicitly with fixed precedence: DENY &gt;
              REQUIRE_APPROVAL &gt; ALLOW.
            </p>
          </div>
          <div id="tools" className="space-y-2 border-l-2 border-ink pl-4">
            <p className="font-mono text-mono-xs uppercase text-ink/70">02</p>
            <h2 className="font-display text-headline-md font-bold">
              Approved Tool Scope
            </h2>
            <p className="font-body text-body-sm text-ink/80">
              Designed exclusively around {APPROVED_TOOLS.join(", ")}.
            </p>
          </div>
          <div id="evidence" className="space-y-2 border-l-2 border-ink pl-4">
            <p className="font-mono text-mono-xs uppercase text-ink/70">03</p>
            <h2 className="font-display text-headline-md font-bold">
              Traceable Audit Records
            </h2>
            <p className="font-body text-body-sm text-ink/80">
              Incomplete test coverage is surfaced explicitly as INSUFFICIENT
              DATA.
            </p>
          </div>
        </div>
      </section>

      {/* Phase 1 Route Directory */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="space-y-1">
            <p className="font-mono text-mono-xs uppercase text-ink/70">
              PHASE 1 FOUNDATION
            </p>
            <h2 className="font-display text-headline-lg font-bold">
              Scaffolded Application Map (17 Routes)
            </h2>
          </div>
          <Badge variant="NEUTRAL_LIGHT">AUTH &amp; MONGODB DEFERRED</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {APP_ROUTES.map((route) => (
            <Link
              key={route.path}
              href={route.href}
              className="group p-4 bg-paper border-2 border-ink rounded-sm hover:bg-electric-yellow transition-colors duration-120 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-xs text-ink/70 tabular-nums">
                  PAGE {String(route.index).padStart(2, "0")}
                </span>
                <span className="font-mono text-mono-xs uppercase px-1.5 py-0.5 border border-ink bg-concrete text-ink">
                  {route.theme}
                </span>
              </div>
              <p className="font-display text-title-md font-bold text-ink">
                {route.navLabel}
              </p>
              <p className="font-mono text-mono-xs text-ink/75 truncate">
                {route.path}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
