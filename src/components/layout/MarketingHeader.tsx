import Link from "next/link";
import { ActionProofLogo } from "@/components/brand/ActionProofLogo";
import { MARKETING_NAV_LINKS } from "@/lib/routes";

export function MarketingHeader() {
  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center shrink-0">
          <ActionProofLogo tone="light" />
        </Link>

        <nav
          aria-label="Primary marketing navigation"
          className="hidden md:flex items-center gap-6"
        >
          {MARKETING_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label text-label-md text-ink hover:text-signal-orange transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-flex px-3 py-1.5 font-label text-label-md text-ink underline underline-offset-4 hover:text-signal-orange transition-colors"
          >
            Log In
          </Link>
          <Link
            href="/register"
            className="inline-flex px-3.5 py-2 bg-ink text-paper border-2 border-ink font-label text-label-md hover:bg-signal-orange hover:text-on-signal-orange transition-colors rounded-sm whitespace-nowrap"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
