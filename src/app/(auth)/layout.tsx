import { AuthHeader } from "@/components/layout/AuthHeader";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <AuthHeader />
      <main className="flex-1 flex flex-col justify-center">{children}</main>
    </div>
  );
}
