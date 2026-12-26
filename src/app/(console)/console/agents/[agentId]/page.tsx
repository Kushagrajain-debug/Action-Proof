import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Agent Details",
};

interface AgentDetailsPageProps {
  params: Promise<{ agentId: string }>;
}

export default async function AgentDetailsPage({
  params,
}: AgentDetailsPageProps) {
  const { agentId } = await params;
  const route = getRouteByPath("/console/agents/[agentId]");
  return (
    <RouteScaffold
      route={route}
      dynamicParams={[{ label: "agentId", value: agentId }]}
      relatedLinks={[
        { label: "All AI Agents", href: "/console/agents" },
        { label: "Testing Centre", href: "/console/testing" },
        { label: "Activity Logs", href: "/console/logs" },
      ]}
    />
  );
}
