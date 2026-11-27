import Link from "next/link";
import { profile } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className={`${SHELL} hairline-grid grid-cols-1 md:grid-cols-12`}>
        <div className="px-4 py-6 sm:px-6 md:col-span-5">
          <p className="font-mono text-[11.5px] tracking-[0.06em] text-ink">{profile.handle}</p>
          <p className="mt-2 font-mono text-[11px] text-slate">
            &copy; {year} {profile.name}. Built and maintained by hand.
          </p>
        </div>
        <nav aria-label="Legal" className="flex items-center gap-6 px-4 py-6 font-mono text-[11px] tracking-[0.06em] text-slate sm:px-6 md:col-span-4">
          <Link href="/privacy-policy" className="link-u">
            PRIVACY_POLICY
          </Link>
          <Link href="/terms" className="link-u">
            TERMS
          </Link>
          <a href="#main" className="link-u">
            TOP ^
          </a>
        </nav>
        <div className="px-4 py-6 font-mono text-[11px] text-dim sm:px-6 md:col-span-3 md:text-right">
          <p>RENDER: STATIC // ISR 3600s</p>
          <p className="mt-1">TRACKERS: 0 // COOKIES: 0</p>
        </div>
      </div>
    </footer>
  );
}
