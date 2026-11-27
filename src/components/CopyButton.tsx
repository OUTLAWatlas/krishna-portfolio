"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

type Props = {
  text: string;
  label: string;
  done?: string;
  className?: string;
  /** Extra context for screen readers, appended after the visible label. */
  context?: string;
};

export function CopyButton({ text, label, done = "COPIED_TO_CLIPBOARD", className, context }: Props) {
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  const t = useRef<number | null>(null);

  useEffect(() => () => {
    if (t.current) window.clearTimeout(t.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("ok");
    } catch {
      setState("err");
    }
    if (t.current) window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setState("idle"), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cx("btn btn-sm", state === "ok" && "border-cyan text-cyan", className)}
    >
      <span aria-live="polite">{state === "ok" ? done : state === "err" ? "COPY_FAILED" : label}</span>
      {context && <span className="sr-only"> {context}</span>}
    </button>
  );
}
