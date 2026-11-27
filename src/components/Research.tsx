import { hackathonSummary, hackathons, papers, patents, profile, type Paper, type Patent } from "@/data/portfolio";
import { SHELL, cx } from "@/lib/cx";
import { CopyButton } from "./CopyButton";
import { SectionHeader } from "./SectionHeader";

function patentCitation(p: Patent) {
  const app = p.applicationNo ? ` Indian Patent Application No. ${p.applicationNo},` : " Indian patent application,";
  return `${p.inventors.replace("Krishna Patil", "K. Patil")}, "${p.title},"${app} ${p.status.toLowerCase()}, ${p.year}.`;
}

function paperCitation(p: Paper) {
  return `${p.authors}, "${p.title}," ${p.venue}, ${p.year}, doi: ${p.doi}.`;
}

function Badge({ children, tone }: { children: React.ReactNode; tone: "ok" | "warn" | "cyan" | "muted" }) {
  const colors = {
    ok: "border-ok/50 text-ok",
    warn: "border-warn/50 text-warn",
    cyan: "border-cyan/50 text-cyan",
    muted: "border-line-strong text-slate",
  } as const;
  return (
    <span className={cx("inline-flex h-6 items-center border px-2 font-mono text-[10.5px] tracking-[0.06em] whitespace-nowrap", colors[tone])}>
      {children}
    </span>
  );
}

function LedgerHead({ label, count }: { label: string; count: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5 sm:px-6">
      <span className="font-mono text-[11px] tracking-[0.08em] text-ink">{label}</span>
      <span className="font-mono text-[11px] text-slate">{count}</span>
    </div>
  );
}

const ROW = "grid grid-cols-1 gap-3 border-b border-line px-4 py-5 sm:px-6 md:grid-cols-12 md:items-start md:gap-6";

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="scroll-mt-14 border-b border-line">
      <div className={SHELL}>
        <SectionHeader
          id="research-title"
          index="02"
          label="RESEARCH & IP"
          title="Patents, IEEE papers, and competitive engineering."
          kicker="A ledger, not a highlight reel. Every row below is a real filing, publication, or result."
        />

        {/* Patents */}
        <LedgerHead label="PATENTS" count={`${patents.length} TOTAL`} />
        {patents.map((p, i) => (
          <div key={p.title} className={ROW}>
            <div className="flex items-center gap-3 md:col-span-3">
              <span className="font-mono text-[11px] text-dim">IP-{String(i + 1).padStart(2, "0")}</span>
              <Badge tone={p.status === "PROCESSED" ? "ok" : "warn"}>STATUS: {p.status}</Badge>
            </div>
            <div className="md:col-span-7">
              <h3 className="text-[18px] font-medium leading-snug tracking-[-0.015em] text-ink">{p.title}</h3>
              <p className="mt-1.5 max-w-[70ch] text-[14.5px] leading-relaxed text-slate">{p.summary}</p>
            </div>
            <div className="md:col-span-2 md:text-right">
              <CopyButton text={patentCitation(p)} label="[COPY CITATION]" done="CITATION_COPIED" context={`for ${p.title}`} />
            </div>
          </div>
        ))}

        {/* Papers */}
        <LedgerHead label="IEEE RESEARCH PUBLICATIONS" count={`${papers.length} PEER-REVIEWED`} />
        {papers.map((p) => {
          const complete = Boolean(p.title && p.doi);
          return (
            <div key={p.slot} className={ROW}>
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="font-mono text-[11px] text-dim">{p.slot}</span>
                <Badge tone="cyan">IEEE // {p.year}</Badge>
              </div>
              <div className="md:col-span-7">
                <h3 className="text-[18px] font-medium leading-snug tracking-[-0.015em] text-ink">
                  {p.title || `Peer-reviewed paper: ${p.area}`}
                </h3>
                <p className="mt-1.5 font-mono text-[12px] text-slate">
                  {p.authors} // {p.venue}
                  {p.doi ? (
                    <>
                      {" // "}
                      <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="link-u text-ink">
                        DOI {p.doi}
                      </a>
                    </>
                  ) : (
                    <span className="text-dim"> // IEEE XPLORE LINK PENDING</span>
                  )}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                {complete ? (
                  <CopyButton text={paperCitation(p)} label="[COPY CITATION]" done="CITATION_COPIED" context={`for ${p.title}`} />
                ) : (
                  <span className="inline-flex h-8 items-center font-mono text-[10.5px] text-dim">CITATION_PENDING</span>
                )}
              </div>
            </div>
          );
        })}

        {/* Hackathons */}
        <LedgerHead label="COMPETITIVE ENGINEERING" count={`${hackathonSummary.count}X NATIONAL FINALIST`} />
        <div className="hairline-grid grid-cols-1 md:grid-cols-12">
          <div className="px-4 py-8 sm:px-6 md:col-span-4">
            <p className="font-mono text-[clamp(3.5rem,8vw,6rem)] font-medium leading-none tracking-[-0.06em] text-ink">
              {hackathonSummary.count}
              <span className="text-cyan">x</span>
            </p>
            <p className="mt-3 font-mono text-[12px] tracking-[0.06em] text-slate">NATIONAL HACKATHON FINALIST</p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-slate">
              {hackathonSummary.role} for{" "}
              {hackathonSummary.teams.map((t, i) => (
                <span key={t}>
                  <em className="not-italic text-ink">{t}</em>
                  {i < hackathonSummary.teams.length - 1 ? " and " : "."}
                </span>
              ))}
            </p>
          </div>
          <ol className="md:col-span-8" aria-label={`Selected finals, ${profile.name}`}>
            {hackathons.map((h, i) => (
              <li
                key={h.event}
                className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-4 last:border-b-0 sm:px-6"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] font-medium tracking-[-0.01em] text-ink">{h.event}</span>
                </span>
                <span className="font-mono text-[11px] tracking-[0.06em] text-slate">{h.host ? h.host.toUpperCase() : "NATIONAL FINAL"}</span>
              </li>
            ))}
            <li className="px-4 py-4 font-mono text-[11px] text-dim sm:px-6">
              + {hackathonSummary.count - hackathons.length} MORE NATIONAL FINALS
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
