import type { ConsoleNavGroup, RouteMeta } from "@/types/domain";

export const APP_ROUTES: readonly RouteMeta[] = [
  {
    index: 1,
    path: "/",
    href: "/",
    navLabel: "Landing",
    title: "AI Can Act. You Set the Limits.",
    summary:
      "Public editorial overview of the Action Gate, policy model, approved tools, and traceable evidence.",
    theme: "light",
    group: "marketing",
    stitchExport: "actionproof_landing_page",
    phaseNote: "Public marketing page scaffold ready for Stitch visual implementation.",
  },
  {
    index: 2,
    path: "/login",
    href: "/login",
    navLabel: "Log In",
    title: "Sign in to ActionProof",
    summary:
      "Workspace sign-in surface. Authentication integration is intentionally deferred in Phase 1.",
    theme: "light",
    group: "auth",
    stitchExport: "actionproof_login",
    phaseNote: "Auth UI scaffold only — no session or credential handling yet.",
  },
  {
    index: 3,
    path: "/register",
    href: "/register",
    navLabel: "Register",
    title: "Register your organisation",
    summary:
      "Organisation onboarding entry point. Account creation is deferred until the auth phase.",
    theme: "light",
    group: "auth",
    stitchExport: "actionproof_register",
    phaseNote: "Registration scaffold only — no database writes yet.",
  },
  {
    index: 4,
    path: "/forgot-password",
    href: "/forgot-password",
    navLabel: "Forgot Password",
    title: "Reset Password",
    summary:
      "Password recovery entry surface matching the light Neo-Brutalist auth shell.",
    theme: "light",
    group: "auth",
    stitchExport: "actionproof_forgot_password",
    phaseNote: "Recovery scaffold only — no email dispatch yet.",
  },
  {
    index: 5,
    path: "/setup",
    href: "/setup",
    navLabel: "Organisation Setup",
    title: "Configure your Action Gate defaults",
    summary:
      "Initial fail-closed gate defaults, decision precedence, and approved tool connections.",
    theme: "light",
    group: "auth",
    stitchExport: "actionproof_organisation_setup",
    phaseNote: "Onboarding defaults scaffold — persistence deferred.",
  },
  {
    index: 6,
    path: "/console",
    href: "/console",
    navLabel: "Dashboard",
    title: "Dashboard Overview",
    summary:
      "Operational summary of intercepted actions, pending approvals, policy posture, and recent audit activity.",
    theme: "dark",
    group: "console",
    consoleSection: "OVERVIEW",
    stitchExport: "actionproof_console_overview",
    phaseNote: "Console overview scaffold connected to shared dark shell.",
  },
  {
    index: 7,
    path: "/console/agents",
    href: "/console/agents",
    navLabel: "AI Agents",
    title: "AI Agent Management",
    summary:
      "Registry of AI agents operating against Customer Database, Invoice Generator, and Email Service.",
    theme: "dark",
    group: "console",
    consoleSection: "GOVERNANCE",
    stitchExport: "actionproof_console_ai_agents",
    phaseNote: "Agent directory scaffold — MongoDB persistence deferred.",
  },
  {
    index: 8,
    path: "/console/agents/[agentId]",
    href: "/console/agents/billing-triage",
    navLabel: "Agent Details",
    title: "Agent Details",
    summary:
      "Per-agent permissions, bound policies, approved tool scopes, and recent gate outcomes.",
    theme: "dark",
    group: "console",
    stitchExport: "actionproof_console_agent_details",
    phaseNote: "Dynamic route scaffold keyed by [agentId].",
  },
  {
    index: 9,
    path: "/console/policies",
    href: "/console/policies",
    navLabel: "Policies",
    title: "Policy Management",
    summary:
      "Deterministic rule catalogue enforcing DENY > REQUIRE_APPROVAL > ALLOW with fail-closed defaults.",
    theme: "dark",
    group: "console",
    consoleSection: "GOVERNANCE",
    stitchExport: "actionproof_console_policy_engine",
    phaseNote: "Policy engine listing scaffold.",
  },
  {
    index: 10,
    path: "/console/policies/new",
    href: "/console/policies/new",
    navLabel: "Policy Builder",
    title: "Policy Builder",
    summary:
      "Rule authoring workspace for defining tool constraints, thresholds, and decision actions.",
    theme: "dark",
    group: "console",
    stitchExport: "actionproof_console_policy_builder",
    phaseNote: "Policy authoring scaffold — rule evaluation deferred.",
  },
  {
    index: 11,
    path: "/console/policies/[policyId]",
    href: "/console/policies/POL-004",
    navLabel: "Policy Details",
    title: "Policy Details",
    summary:
      "Inspection view for a specific deterministic policy rule, condition logic, and linked agents.",
    theme: "dark",
    group: "console",
    stitchExport: "actionproof_console_policy_details",
    phaseNote: "Dynamic route scaffold keyed by [policyId].",
  },
  {
    index: 12,
    path: "/console/testing",
    href: "/console/testing",
    navLabel: "Testing Centre",
    title: "Testing Centre",
    summary:
      "Pre-deployment scenario runner for validating AI agent actions against active policy rules.",
    theme: "dark",
    group: "console",
    consoleSection: "VALIDATION",
    stitchExport: "actionproof_console_agent_testing",
    phaseNote: "Validation runner scaffold.",
  },
  {
    index: 13,
    path: "/console/testing/results/[runId]",
    href: "/console/testing/results/TR-204",
    navLabel: "Test Results",
    title: "Test Results",
    summary:
      "Scenario-by-scenario policy evaluation outcomes, regressions, and INSUFFICIENT DATA flags for a validation run.",
    theme: "dark",
    group: "console",
    consoleSection: "VALIDATION",
    stitchExport: "actionproof_console_test_results",
    phaseNote: "Dynamic route scaffold keyed by [runId].",
  },
  {
    index: 14,
    path: "/console/approvals",
    href: "/console/approvals",
    navLabel: "Approval Centre",
    title: "Approval Centre",
    summary:
      "Human-in-the-loop review queue for actions paused by REQUIRE_APPROVAL policy rules.",
    theme: "dark",
    group: "console",
    consoleSection: "OPERATIONS",
    badge: "3",
    stitchExport: "actionproof_console_approval_queue",
    phaseNote: "Approval queue scaffold (badge value is placeholder demo data).",
  },
  {
    index: 15,
    path: "/console/logs",
    href: "/console/logs",
    navLabel: "Activity Logs",
    title: "Traceable Audit Records",
    summary:
      "Chronological record of intercepted tool actions, matched policy rules, and reviewer decisions.",
    theme: "dark",
    group: "console",
    consoleSection: "OPERATIONS",
    stitchExport: "actionproof_console_activity_logs",
    phaseNote: "Traceable Audit Records scaffold.",
  },
  {
    index: 16,
    path: "/console/reports",
    href: "/console/reports",
    navLabel: "Reliability Reports",
    title: "Agent Reliability Assessment",
    summary:
      "Evidence-based reliability summaries with explicit coverage indicators and INSUFFICIENT DATA handling.",
    theme: "dark",
    group: "console",
    consoleSection: "INTELLIGENCE",
    stitchExport: "actionproof_console_reliability_reports",
    phaseNote: "Reliability assessment scaffold.",
  },
  {
    index: 17,
    path: "/console/settings",
    href: "/console/settings",
    navLabel: "Settings",
    title: "Workspace Settings",
    summary:
      "Organisation profile, fail-closed gate posture, approved tool configuration, and reviewer controls.",
    theme: "dark",
    group: "console",
    consoleSection: "SYSTEM",
    stitchExport: "actionproof_console_settings",
    phaseNote: "Workspace settings scaffold — persistence deferred.",
  },
] as const;

export const CONSOLE_NAV_SECTIONS: readonly ConsoleNavGroup[] = [
  "OVERVIEW",
  "GOVERNANCE",
  "VALIDATION",
  "OPERATIONS",
  "INTELLIGENCE",
  "SYSTEM",
] as const;

export const MARKETING_NAV_LINKS = [
  { label: "Action Gate", href: "/#action-gate" },
  { label: "Policy Model", href: "/#policy-model" },
  { label: "Tools", href: "/#tools" },
  { label: "Evidence", href: "/#evidence" },
] as const;

export function getRouteByPath(path: string): RouteMeta {
  const match = APP_ROUTES.find((route) => route.path === path);
  if (!match) {
    throw new Error(`Unknown route metadata path: ${path}`);
  }
  return match;
}

export function getConsoleNavBySection(section: ConsoleNavGroup): RouteMeta[] {
  return APP_ROUTES.filter(
    (route) => route.group === "console" && route.consoleSection === section
  );
}
