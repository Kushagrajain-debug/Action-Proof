import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  const route = getRouteByPath("/register");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Log In", href: "/login" },
        { label: "Organisation Setup", href: "/setup" },
      ]}
    />
  );
}
