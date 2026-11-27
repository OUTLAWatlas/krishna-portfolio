"use client";

import { useRef, useState } from "react";
import { apiRoutes } from "@/data/portfolio";
import { cx } from "@/lib/cx";

type RouteKey = keyof typeof apiRoutes;
const ROUTES = Object.keys(apiRoutes) as RouteKey[];
const LATENCY_MS = 11;

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g;

function highlight(json: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of json.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(json.slice(last, start));
    if (m[1]) {
      const isKey = Boolean(m[2]);
      out.push(
        <span key={i++} className={isKey ? "text-slate" : "text-ink"}>
          {m[1]}
        </span>,
      );
      if (m[2]) out.push(m[2]);
    } else if (m[3]) {
      out.push(
        <span key={i++} className="text-warn">
          {m[3]}
        </span>,
      );
    } else if (m[4]) {
      out.push(
        <span key={i++} className="text-cyan">
          {m[4]}
        </span>,
      );
    }
    last = start + m[0].length;
  }
  if (last < json.length) out.push(json.slice(last));
  return out;
}

type Props = {
  /** Shorter response pane, for docking under another element. */
  compact?: boolean;
  className?: string;
};

export function ApiPlayground({ compact = false, className }: Props) {
  const [route, setRoute] = useState<RouteKey>("status");
  const [pending, setPending] = useState(false);
  const [count, setCount] = useState(1);
  const timer = useRef<number | null>(null);

  const call = (key: RouteKey) => {
    if (timer.current) window.clearTimeout(timer.current);
    setRoute(key);
    setPending(true);
    timer.current = window.setTimeout(() => {
      setPending(false);
      setCount((c) => c + 1);
    }, LATENCY_MS * 12); // visible "in flight" beat; the reported server time stays 11ms
  };

  const body = JSON.stringify(apiRoutes[route].body, null, 2);

  return (
    <div className={cx("flex h-full min-w-0 flex-col border border-line-strong bg-surface", className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[11px] tracking-[0.06em] text-slate">PING_ME // MINI-API</span>
        <span className="font-mono text-[10.5px] text-dim">MOCK, RUNS IN BROWSER</span>
      </div>

      <div className="flex flex-wrap gap-px border-b border-line bg-line" role="group" aria-label="Choose an endpoint">
        {ROUTES.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => call(key)}
            aria-pressed={route === key}
            className={cx(
              "flex-1 px-3 py-2.5 text-left font-mono text-[12px] transition-colors duration-150",
              route === key ? "bg-obsidian text-cyan" : "bg-surface text-slate hover:bg-surface-2 hover:text-ink",
            )}
          >
            <span className={route === key ? "text-cyan" : "text-ok"}>GET</span> {apiRoutes[key].path}
          </button>
        ))}
      </div>

      <div className="border-b border-line px-4 py-2.5 font-mono text-[11.5px] text-slate">
        <span className="text-dim">$</span> curl -i krishnapatil.dev/api{apiRoutes[route].path}
      </div>

      <div className="relative min-h-0 flex-1" aria-live="polite" aria-busy={pending}>
        <pre
          className={cx(
            "overflow-auto px-4 py-3 font-mono leading-[1.6] text-ink",
            compact ? "h-[260px] text-[11.5px] lg:h-[232px]" : "h-[300px] text-[12px] sm:h-[320px]",
          )}
        >
          {pending ? (
            <span className="text-slate">
              awaiting response<span className="caret">_</span>
            </span>
          ) : (
            <>
              <span className="text-ok">HTTP/1.1 200 OK</span>
              {"\n"}
              <span className="text-dim">content-type: application/json</span>
              {"\n"}
              <span className="text-dim">
                x-response-time: <span className="text-cyan">{LATENCY_MS}ms</span>
              </span>
              {"\n"}
              <span className="text-dim">x-request-id: req_{String(count).padStart(4, "0")}</span>
              {"\n\n"}
              {highlight(body)}
            </>
          )}
        </pre>
      </div>
    </div>
  );
}
