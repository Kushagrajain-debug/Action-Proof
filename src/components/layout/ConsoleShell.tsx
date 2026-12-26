"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ActionProofLogo } from "@/components/brand/ActionProofLogo";
import { Badge } from "@/components/ui/Badge";
import {
  APP_ROUTES,
  CONSOLE_NAV_SECTIONS,
  getConsoleNavBySection,
} from "@/lib/routes";
import { cn } from "@/lib/cn";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/console") {
    return pathname === "/console";
  }
  if (href === "/console/testing") {
    return pathname === "/console/testing";
  }
  if (href.startsWith("/console/testing/results/")) {
    return (
      pathname === "/console/testing/results" ||
      pathname.startsWith("/console/testing/results/")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function resolvePageTitle(pathname: string): string {
  const exact = APP_ROUTES.find(
    (route) => route.group === "console" && route.path === pathname
  );
  if (exact) return exact.title;
  if (pathname.startsWith("/console/agents/")) return "Agent Details";
  if (pathname.startsWith("/console/policies/")) return "Policy Details";
  if (pathname.startsWith("/console/testing/results")) return "Test Results";
  return "Console";
}

interface ConsoleShellProps {
  children: React.ReactNode;
}

export function ConsoleShell({ children }: ConsoleShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pageTitle = resolvePageTitle(pathname);

  const navContent = (
    <nav aria-label="Console navigation" className="p-4 space-y-6">
      {CONSOLE_NAV_SECTIONS.map((section) => {
        const items = getConsoleNavBySection(section);
        return (
          <div key={section}>
            <div className="px-2.5 mb-2 font-mono text-mono-xs uppercase text-secondary-text">
              {section}
            </div>
            <div className="space-y-1">
              {items.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <Link
                    key={item.path}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between px-2.5 py-2 rounded-sm text-body-sm transition-colors duration-120",
                      active
                        ? "bg-secondary-graphite border-l-2 border-signal-orange text-primary-text font-medium"
                        : "text-secondary-text hover:text-primary-text hover:bg-graphite border-l-2 border-transparent"
                    )}
                  >
                    <span>{item.navLabel}</span>
                    {item.badge ? (
                      <span className="font-mono text-mono-xs px-1.5 py-0.5 bg-require-approval-container text-require-approval border border-require-approval/40 rounded-sm tabular-nums">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-deep-charcoal text-primary-text flex">
      {/* Mobile navigation overlay */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 bg-deep-charcoal/95 lg:hidden flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Console navigation menu"
        >
          <div className="h-14 px-5 border-b border-border-grey flex items-center justify-between shrink-0">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center"
            >
              <ActionProofLogo tone="dark" compact />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-border-grey font-mono text-mono-xs text-primary-text rounded-sm"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              CLOSE
            </button>
          </div>
          <div className="flex-1">{navContent}</div>
          <div className="p-4 border-t border-border-grey space-y-1">
            <div className="font-mono text-mono-xs text-allow uppercase">
              FAIL-CLOSED GATE ACTIVE
            </div>
            <div className="font-mono text-mono-xs text-secondary-text">
              DENY &gt; REQ &gt; ALLOW
            </div>
          </div>
        </div>
      ) : null}

      {/* Desktop fixed 248px sidebar */}
      <aside className="w-[248px] shrink-0 bg-deep-charcoal border-r border-border-grey hidden lg:flex flex-col justify-between">
        <div>
          <div className="h-14 px-5 border-b border-border-grey flex items-center">
            <Link href="/" className="inline-flex items-center">
              <ActionProofLogo tone="dark" compact />
            </Link>
          </div>
          {navContent}
        </div>

        <div className="p-4 border-t border-border-grey space-y-1.5">
          <div className="font-mono text-mono-xs text-allow uppercase">
            FAIL-CLOSED GATE ACTIVE
          </div>
          <div className="font-mono text-mono-xs text-secondary-text">
            DENY &gt; REQ &gt; ALLOW
          </div>
        </div>
      </aside>

      {/* Main operational workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-border-grey bg-deep-charcoal px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1 border border-border-grey font-mono text-mono-xs text-primary-text rounded-sm"
              aria-label="Open navigation menu"
            >
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              MENU
            </button>
            <span className="font-display text-title-lg font-bold truncate">
              {pageTitle}
            </span>
            <Badge variant="DEMO_DATA" className="hidden sm:inline-flex">
              DEMO DATA
            </Badge>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-block font-mono text-mono-xs text-secondary-text">
              Phase 1 Scaffold
            </span>
            <Link
              href="/console/testing"
              className="px-3.5 py-1.5 bg-electric-yellow text-ink font-label text-label-md font-semibold border border-ink hover:bg-paper transition-colors duration-120 rounded-sm whitespace-nowrap"
            >
              Run Validation
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-[1440px] w-full">{children}</main>
      </div>
    </div>
  );
}
