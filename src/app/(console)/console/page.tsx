import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Console Overview",
};

export default function ConsoleOverviewPage() {
  const route = getRouteByPath("/console");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "AI Agents", href: "/console/agents" },
        { label: "Policies", href: "/console/policies" },
        { label: "Approval Centre", href: "/console/approvals" },
      ]}
    />
  );
}
