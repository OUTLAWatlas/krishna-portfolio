import Link from "next/link";
import { nav, profile } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";
import { CommandPalette } from "./CommandPalette";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-obsidian/90 backdrop-saturate-150 supports-[backdrop-filter]:backdrop-blur-xl">
      <div className={`${SHELL} flex min-h-16 items-center gap-3 px-4 sm:px-6`}>
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="flex size-10 shrink-0 items-center justify-center border border-line-strong font-mono text-[13px] font-bold tracking-[-0.06em] text-ink transition-colors hover:border-cyan hover:text-cyan"
            aria-label={`${profile.handle}, home`}
          >
            KP
          </Link>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-[13px] font-semibold leading-tight tracking-[-0.02em] text-ink">{profile.name}</p>
            <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.08em] text-slate">
              <span className="live-dot inline-block size-1.5 rounded-full bg-ok" aria-hidden="true" />
              {profile.statusBadgeShort}
            </p>
          </div>
        </div>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 whitespace-nowrap border-b border-transparent px-3 py-2 text-[12px] font-medium text-slate transition-colors duration-150 hover:border-cyan hover:text-ink"
            >
              <span className="font-mono text-[10px] text-cyan">{item.index}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <CommandPalette />
          <ThemeToggle />
          <a href={profile.resumePath} className="btn btn-sm hidden sm:inline-flex" target="_blank" rel="noopener">
            RESUME <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
