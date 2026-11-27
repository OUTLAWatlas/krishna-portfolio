import Link from "next/link";
import { nav, profile } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";
import { CommandPalette } from "./CommandPalette";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-obsidian/95 backdrop-saturate-150 supports-[backdrop-filter]:bg-obsidian/85 supports-[backdrop-filter]:backdrop-blur-sm">
      <div className={`${SHELL} flex h-14 items-stretch`}>
        <div className="flex min-w-0 items-center gap-4 px-4 sm:px-5">
          <Link
            href="/"
            className="whitespace-nowrap font-mono text-[12px] font-medium tracking-[0.06em] text-ink transition-colors duration-150 hover:text-cyan"
          >
            <span className="sm:hidden">K.PATIL // SYS</span>
            <span className="hidden sm:inline">{profile.handle}</span>
          </Link>
          <span
            className="hidden items-center gap-2 border border-line-strong px-2 py-1 whitespace-nowrap font-mono text-[10.5px] tracking-[0.06em] text-slate wide:inline-flex"
            title={profile.statusBadge}
          >
            <span className="live-dot inline-block size-1.5 bg-ok" aria-hidden="true" />
            {profile.statusBadge}
          </span>
          <span className="hidden items-center gap-2 border border-line-strong px-2 py-1 whitespace-nowrap font-mono text-[10.5px] tracking-[0.06em] text-slate md:inline-flex lg:hidden xl:inline-flex wide:hidden">
            <span className="live-dot inline-block size-1.5 bg-ok" aria-hidden="true" />
            {profile.statusBadgeShort}
          </span>
        </div>

        <nav aria-label="Primary" className="ml-auto hidden items-stretch lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 whitespace-nowrap border-l border-line px-4 font-mono text-[11.5px] tracking-[0.06em] text-slate transition-colors duration-150 hover:bg-surface hover:text-ink"
            >
              <span className="text-dim transition-colors duration-150 group-hover:text-cyan">[{item.index}]</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-stretch lg:ml-0">
          <CommandPalette />
          <div className="flex items-center border-l border-line px-3 sm:px-4">
            <a href={profile.resumePath} className="btn btn-sm" target="_blank" rel="noopener">
              RESUME.PDF
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
