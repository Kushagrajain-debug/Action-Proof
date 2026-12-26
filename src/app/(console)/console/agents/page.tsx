import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "AI Agents",
};

export default function AgentsPage() {
  const route = getRouteByPath("/console/agents");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        {
          label: "Sample Agent Details",
          href: "/console/agents/billing-triage",
        },
        { label: "Policies", href: "/console/policies" },
      ]}
    />
  );
}
