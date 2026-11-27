"use client";

import { useId, useState } from "react";
import { isPlaceholder, type Project } from "@/data/portfolio";
import { cx } from "@/lib/cx";

type Props = { project: Project; flow: React.ReactNode };

export function ProjectCard({ project, flow }: Props) {
  const [open, setOpen] = useState(false);
  const regionId = useId();
  const [primary, ...secondary] = project.links;
  const primaryReady = !isPlaceholder(primary.href);
  const route = primary.kind === "deployment" ? "LIVE DEPLOYMENT" : "GITHUB REPO";

  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-name`} className="group/card flex scroll-mt-20 flex-col">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
        <span className="font-mono text-[11px] tracking-[0.06em] text-slate">
          <span className="text-cyan">[{project.index}]</span> {project.category.toUpperCase()}
        </span>
        <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.08em] text-dim sm:inline">ROUTE: {route}</span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-6 pt-6 sm:px-6 sm:pt-8">
        <h3 id={`${project.slug}-name`} className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.03em]">
          {primaryReady ? (
            <a
              href={primary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-cyan"
            >
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </h3>
        <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-slate">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${project.name} stack`}>
          {project.stack.map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
          {primaryReady ? (
            <a href={primary.href} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary">
              [{primary.label} -&gt;]
            </a>
          ) : (
            <span className="btn btn-sm cursor-not-allowed text-dim hover:border-line-strong hover:text-dim" aria-disabled="true">
              [{primary.label}: LINK_PENDING]
            </span>
          )}
          {secondary.map((l) =>
            isPlaceholder(l.href) ? null : (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                [{l.label}]
              </a>
            ),
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={regionId}
            className={cx("btn btn-sm ml-auto", open && "border-cyan text-cyan")}
          >
            [{open ? "HIDE FLOW" : "VIEW FLOW"}]
          </button>
        </div>
      </div>

      <div id={regionId} className="expand border-line" data-open={open} style={{ borderTopWidth: open ? 1 : 0 }}>
        <div>
          <div className="bg-obsidian px-4 py-5 sm:px-6" inert={!open}>
            {flow}
          </div>
        </div>
      </div>
    </article>
  );
}
