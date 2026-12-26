import Link from "next/link";
import { ActionProofLogo } from "@/components/brand/ActionProofLogo";
import { APPROVED_TOOLS } from "@/types/domain";

export function MarketingFooter() {
  return (
    <footer className="border-t-2 border-ink bg-paper text-ink">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <ActionProofLogo tone="light" compact />
          <p className="font-body text-body-sm text-ink/80 max-w-sm">
            Deterministic policy enforcement, pre-deployment testing, and
            traceable audit records for AI agents interacting with business
            tools.
          </p>
        </div>

        <div className="md:col-span-4 space-y-2">
          <p className="font-mono text-mono-xs uppercase text-ink/70">
            Approved Business Tools
          </p>
          <ul className="space-y-1 font-body text-body-sm">
            {APPROVED_TOOLS.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2">
          <p className="font-mono text-mono-xs uppercase text-ink/70">
            Application
          </p>
          <ul className="space-y-1 font-body text-body-sm">
            <li>
              <Link href="/login" className="hover:text-signal-orange underline-offset-4 hover:underline">
                Log In
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-signal-orange underline-offset-4 hover:underline">
                Register
              </Link>
            </li>
            <li>
              <Link href="/console" className="hover:text-signal-orange underline-offset-4 hover:underline">
                Console Preview
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-2 font-mono text-mono-xs uppercase text-ink/70">
          <span>DECISION PRECEDENCE: DENY &gt; REQUIRE_APPROVAL &gt; ALLOW</span>
          <span>PHASE 1 FOUNDATION · NO AUTH OR DATABASE CONNECTED</span>
        </div>
      </div>
    </footer>
  );
}
