import Link from "next/link";
import { ActionProofLogo } from "@/components/brand/ActionProofLogo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <header className="border-b-2 border-ink bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center">
            <ActionProofLogo tone="light" />
          </Link>
          <span className="font-mono text-mono-xs uppercase text-ink">
            HTTP 404
          </span>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl bg-paper border-2 border-ink p-8 shadow-hard-ink space-y-6">
          <span className="inline-block px-2 py-1 bg-deny text-on-deny border border-ink font-mono text-mono-xs uppercase">
            DENY · ROUTE NOT FOUND
          </span>
          <h1 className="font-display text-headline-lg font-bold text-ink">
            This route is outside the application map.
          </h1>
          <p className="font-body text-body-md text-ink/80">
            Unmatched routes fail closed. Return to the public landing page or
            open the operational console overview.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/"
              className="px-4 py-2.5 bg-ink text-paper border-2 border-ink font-label text-label-md hover:bg-signal-orange hover:text-on-signal-orange transition-colors rounded-sm"
            >
              Return Home
            </Link>
            <Link
              href="/console"
              className="px-4 py-2.5 bg-electric-yellow text-ink border-2 border-ink font-label text-label-md hover:bg-paper transition-colors rounded-sm"
            >
              Open Console
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
