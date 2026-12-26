import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Reliability Reports",
};

export default function ReportsPage() {
  const route = getRouteByPath("/console/reports");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Sample Run (TR-204)", href: "/console/testing/results/TR-204" },
        { label: "Activity Logs", href: "/console/logs" },
      ]}
    />
  );
}
