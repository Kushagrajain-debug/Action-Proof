import type { Metadata } from "next";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { getRouteByPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Forgot Password",
};

export default function ForgotPasswordPage() {
  const route = getRouteByPath("/forgot-password");
  return (
    <RouteScaffold
      route={route}
      relatedLinks={[
        { label: "Back to Log In", href: "/login" },
        { label: "Register", href: "/register" },
      ]}
    />
  );
}
