import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Activity Logs",
};

export default function LogsPage() {
  const route = getRouteByPath("/console/logs");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Approval Centre", href: "/console/approvals" },
        { label: "Reliability Reports", href: "/console/reports" },
      ]}
    />
  );
}
