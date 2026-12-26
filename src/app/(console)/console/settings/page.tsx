import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  const route = getRouteByPath("/console/settings");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Organisation Setup", href: "/setup" },
        { label: "Dashboard Overview", href: "/console" },
      ]}
    />
  );
}
