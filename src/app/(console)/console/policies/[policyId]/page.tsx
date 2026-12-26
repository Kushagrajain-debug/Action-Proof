import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Policy Details",
};

interface PolicyDetailsPageProps {
  params: Promise<{ policyId: string }>;
}

export default async function PolicyDetailsPage({
  params,
}: PolicyDetailsPageProps) {
  const { policyId } = await params;
  const route = getRouteByPath("/console/policies/[policyId]");
  return (
    <RouteScaffold
      route={route}
      dynamicParams={[{ label: "policyId", value: policyId }]}
      relatedLinks={[
        { label: "All Policies", href: "/console/policies" },
        { label: "Policy Builder", href: "/console/policies/new" },
        { label: "Testing Centre", href: "/console/testing" },
      ]}
    />
  );
}
