import Link from "next/link";
import { ActionProofLogo } from "@/components/brand/ActionProofLogo";

export function AuthHeader() {
  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center shrink-0">
          <ActionProofLogo tone="light" />
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="font-label text-label-md text-ink hover:text-signal-orange transition-colors"
          >
            Log In
          </Link>
          <Link
            href="/register"
            className="font-label text-label-md text-ink underline underline-offset-4 hover:text-signal-orange transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
