import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Organisation Setup",
};

export default function SetupPage() {
  const route = getRouteByPath("/setup");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Enter Console", href: "/console" },
        { label: "Back to Register", href: "/register" },
      ]}
    />
  );
}
