import { profile } from "@/data/portfolio";
import { getTelemetry, type ContributionDay } from "@/lib/github";

const SHADES = [
  "var(--color-telemetry-0)",
  "var(--color-telemetry-1)",
  "var(--color-telemetry-2)",
  "var(--color-telemetry-3)",
  "var(--color-telemetry-4)",
];

function level(count: number, max: number) {
  if (count === 0 || max === 0) return 0;
  const r = count / max;
  if (r > 0.75) return 4;
  if (r > 0.45) return 3;
  if (r > 0.2) return 2;
  return 1;
}

function fmt(iso: string) {
  const d = new Date(iso);
  return `${d.toISOString().slice(0, 10)} ${d.toISOString().slice(11, 16)} UTC`;
}

function Heatmap({ days }: { days: ContributionDay[] }) {
  const first = new Date(`${days[0].date}T00:00:00Z`);
  const pad = first.getUTCDay(); // 0 = Sunday, so columns start on Sunday
  const cells = [...Array<ContributionDay | null>(pad).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);
  const max = Math.max(...days.map((d) => d.count));
  const size = 11;
  const gap = 3;
  const W = weeks * (size + gap) - gap;
  const H = 7 * (size + gap) - gap;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      className="block h-auto max-w-full"
      preserveAspectRatio="xMinYMid meet" role="img" aria-label="Activity heatmap, one square per day">
      {cells.map((d, i) => {
        if (!d) return null;
        const x = Math.floor(i / 7) * (size + gap);
        const y = (i % 7) * (size + gap);
        return (
          <rect key={d.date} x={x} y={y} width={size} height={size} fill={SHADES[level(d.count, max)]}>
            <title>{`${d.date}: ${d.count}`}</title>
          </rect>
        );
      })}
    </svg>
  );
}

export async function Telemetry() {
  const result = await getTelemetry(profile.githubUsername);
  const user = profile.githubUsername;

  return (
    <div role="region" aria-label="GitHub telemetry" className="hairline-grid grid-cols-1 border-t border-line lg:grid-cols-12">
        <div className="px-4 py-5 sm:px-6 lg:col-span-3">
          <p className="font-mono text-[11px] tracking-[0.08em] text-slate">
            <span className="text-cyan">GET</span> api.github.com
          </p>
          <p className="mt-2 font-mono text-[13px] text-ink">GITHUB.TELEMETRY</p>
          {result.ok ? (
            <p className="mt-1 font-mono text-[11px] text-dim">
              {result.data.windowLabel} // {result.data.source === "contributions" ? "CONTRIB GRAPH" : "PUBLIC EVENT FEED"}
            </p>
          ) : null}
        </div>

        {result.ok ? (
          <>
            <div className="flex flex-col justify-center gap-3 px-4 py-5 sm:px-6 lg:col-span-6">
              <Heatmap days={result.data.days} />
              <div className="flex items-center justify-between font-mono text-[10.5px] text-dim">
                <span>
                  {result.data.total} {result.data.unit} // {result.data.activeDays} active days
                </span>
                <span className="flex items-center gap-1" aria-hidden="true">
                  LESS
                  {SHADES.map((c) => (
                    <span key={c} className="inline-block size-2" style={{ background: c }} />
                  ))}
                  MORE
                </span>
              </div>
            </div>
            <div className="px-4 py-5 sm:px-6 lg:col-span-3">
              <p className="mono-label">LATEST_PUBLIC_PUSH</p>
              {result.data.latest ? (
                <>
                  <a
                    href={result.data.latest.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-u mt-2 inline-block break-all font-mono text-[14px] text-ink"
                  >
                    {user}/{result.data.latest.repo}
                  </a>
                  <p className="mt-1 font-mono text-[11px] text-slate">
                    <time dateTime={result.data.latest.pushedAt}>{fmt(result.data.latest.pushedAt)}</time>
                  </p>
                </>
              ) : (
                <p className="mt-2 font-mono text-[12px] text-slate">NO_PUBLIC_REPOS</p>
              )}
              <p className="mt-4 font-mono text-[10px] text-dim">SYNCED {fmt(result.data.fetchedAt)}</p>
            </div>
          </>
        ) : (
          <div className="flex items-center px-4 py-5 sm:px-6 lg:col-span-9">
            <p className="font-mono text-[12px] text-slate">
              <span className="text-warn">503</span> TELEMETRY_OFFLINE // {result.reason}. Live data appears after the next build or
              hourly revalidation.
            </p>
          </div>
        )}
    </div>
  );
}
