import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Testing Centre",
};

export default function TestingPage() {
  const route = getRouteByPath("/console/testing");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Sample Run (TR-204)", href: "/console/testing/results/TR-204" },
        { label: "Policies", href: "/console/policies" },
      ]}
    />
  );
}
