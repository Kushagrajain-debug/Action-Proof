import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Log In",
};

export default function LoginPage() {
  const route = getRouteByPath("/login");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Register", href: "/register" },
        { label: "Forgot Password", href: "/forgot-password" },
        { label: "Console Overview", href: "/console" },
      ]}
    />
  );
}
