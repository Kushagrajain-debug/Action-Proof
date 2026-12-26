import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Policy Builder",
};

export default function PolicyBuilderPage() {
  const route = getRouteByPath("/console/policies/new");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Back to Policies", href: "/console/policies" },
        { label: "Sample Policy (POL-004)", href: "/console/policies/POL-004" },
      ]}
    />
  );
}
