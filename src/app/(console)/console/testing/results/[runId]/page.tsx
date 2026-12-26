import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Test Results",
};

interface TestResultsPageProps {
  params: Promise<{ runId: string }>;
}

export default async function TestResultsPage({
  params,
}: TestResultsPageProps) {
  const { runId } = await params;
  const route = getRouteByPath("/console/testing/results/[runId]");
  return (
    <RouteScaffold
      route={route}
      dynamicParams={[{ label: "runId", value: runId }]}
      relatedLinks={[
        { label: "Testing Centre", href: "/console/testing" },
        { label: "Reliability Reports", href: "/console/reports" },
      ]}
    />
  );
}
