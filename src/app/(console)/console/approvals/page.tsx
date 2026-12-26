import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Approval Centre",
};

export default function ApprovalsPage() {
  const route = getRouteByPath("/console/approvals");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Activity Logs", href: "/console/logs" },
        { label: "Dashboard Overview", href: "/console" },
      ]}
    />
  );
}
