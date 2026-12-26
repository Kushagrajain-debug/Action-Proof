import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Policies",
};

export default function PoliciesPage() {
  const route = getRouteByPath("/console/policies");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Policy Builder", href: "/console/policies/new" },
        { label: "Sample Policy (POL-004)", href: "/console/policies/POL-004" },
      ]}
    />
  );
}
