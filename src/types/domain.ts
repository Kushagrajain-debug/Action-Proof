export type PolicyDecision = "ALLOW" | "DENY" | "REQUIRE_APPROVAL";

export type ApprovedTool =
  | "Customer Database"
  | "Invoice Generator"
  | "Email Service";

export type RouteTheme = "light" | "dark";

export type ConsoleNavGroup =
  | "OVERVIEW"
  | "GOVERNANCE"
  | "VALIDATION"
  | "OPERATIONS"
  | "INTELLIGENCE"
  | "SYSTEM";

export interface RouteMeta {
  /** Display order matching Pages 01–17 in the canonical design system. */
  index: number;
  /** Canonical Next.js App Router path (pattern for dynamic routes). */
  path: string;
  /** Example navigable href (used for sidebar/index links on dynamic routes). */
  href: string;
  /** Short navigation label. */
  navLabel: string;
  /** Page heading / title. */
  title: string;
  /** Brief one-line description of the route's responsibility. */
  summary: string;
  /** Hybrid light/dark surface assignment. */
  theme: RouteTheme;
  /** Route group folder name. */
  group: "marketing" | "auth" | "console";
  /** Matching Stitch export folder name under stitch_actionproof_landing_page/. */
  stitchExport: string;
  /** Sidebar section for authenticated console routes. */
  consoleSection?: ConsoleNavGroup;
  /** Optional static badge count shown in console sidebar (demo placeholder). */
  badge?: string;
  /** Planned implementation phase note. */
  phaseNote: string;
}

export const DECISION_PRECEDENCE = ["DENY", "REQUIRE_APPROVAL", "ALLOW"] as const;

export const APPROVED_TOOLS: readonly ApprovedTool[] = [
  "Customer Database",
  "Invoice Generator",
  "Email Service",
] as const;
