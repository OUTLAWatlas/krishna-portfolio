import "server-only";
import { isPlaceholder } from "@/data/portfolio";

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface Telemetry {
  source: "contributions" | "public-events";
  windowLabel: string;
  unit: string;
  days: ContributionDay[];
  total: number;
  activeDays: number;
  latest: { repo: string; url: string; pushedAt: string } | null;
  fetchedAt: string;
}

export type TelemetryResult = { ok: true; data: Telemetry } | { ok: false; reason: string };

const REVALIDATE = 3600;
// Optional override (e.g. GitHub Enterprise or a local mock); defaults to the public API.
const API = process.env.GITHUB_API_URL ?? "https://api.github.com";

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-telemetry",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/** Fill a contiguous run of days ending today so the heatmap has no gaps. */
function fillDays(counts: Map<string, number>, span: number): ContributionDay[] {
  const out: ContributionDay[] = [];
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  for (let i = span - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = isoDay(d);
    out.push({ date: key, count: counts.get(key) ?? 0 });
  }
  return out;
}

async function fromGraphQL(username: string): Promise<ContributionDay[] | null> {
  if (!process.env.GITHUB_TOKEN) return null;
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`;
  const res = await fetch(`${API}/graphql`, {
    method: "POST",
    headers: { ...headers(), "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  const json = (await res.json()) as {
    data?: { user?: { contributionsCollection: { contributionCalendar: { weeks: { contributionDays: { date: string; contributionCount: number }[] }[] } } } };
  };
  const weeks = json.data?.user?.contributionsCollection.contributionCalendar.weeks;
  if (!weeks) return null;
  return weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
}

async function fromEvents(username: string): Promise<ContributionDay[] | null> {
  // The public events feed covers roughly the last 90 days, capped at 300 events.
  const counts = new Map<string, number>();
  let any = false;
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(`${API}/users/${encodeURIComponent(username)}/events/public?per_page=100&page=${page}`, {
      headers: headers(),
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return any ? fillDays(counts, 91) : null;
    any = true;
    const events = (await res.json()) as { created_at: string }[];
    for (const e of events) {
      const key = e.created_at.slice(0, 10);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    if (events.length < 100) break;
  }
  return fillDays(counts, 91);
}

async function latestPush(username: string): Promise<Telemetry["latest"]> {
  const res = await fetch(`${API}/users/${encodeURIComponent(username)}/repos?sort=pushed&direction=desc&per_page=1&type=owner`, {
    headers: headers(),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  const repos = (await res.json()) as { name: string; html_url: string; pushed_at: string }[];
  const r = repos[0];
  return r ? { repo: r.name, url: r.html_url, pushedAt: r.pushed_at } : null;
}

export async function getTelemetry(username: string): Promise<TelemetryResult> {
  if (!username || isPlaceholder(username)) {
    return { ok: false, reason: "GITHUB_USERNAME_NOT_CONFIGURED" };
  }
  try {
    const [contrib, latest] = await Promise.all([fromGraphQL(username), latestPush(username)]);
    let days = contrib;
    let source: Telemetry["source"] = "contributions";
    if (!days) {
      days = await fromEvents(username);
      source = "public-events";
    }
    if (!days) return { ok: false, reason: "GITHUB_API_UNREACHABLE" };
    const total = days.reduce((s, d) => s + d.count, 0);
    return {
      ok: true,
      data: {
        source,
        windowLabel: source === "contributions" ? "LAST 12 MONTHS" : "LAST 90 DAYS",
        unit: source === "contributions" ? "contributions" : "public events",
        days,
        total,
        activeDays: days.filter((d) => d.count > 0).length,
        latest,
        fetchedAt: new Date().toISOString(),
      },
    };
  } catch {
    return { ok: false, reason: "GITHUB_API_UNREACHABLE" };
  }
}
