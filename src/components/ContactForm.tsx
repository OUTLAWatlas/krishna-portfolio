"use client";

import { useState } from "react";
import { inquiryTypes, profile } from "@/data/portfolio";
import { cx } from "@/lib/cx";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`;

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // bot filled the hidden field

    setState({ kind: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          inquiry_type: data.get("inquiry_type"),
          brief: data.get("brief"),
          _subject: `[krishnapatil.dev] ${data.get("inquiry_type")} inquiry from ${data.get("name")}`,
          _replyto: data.get("email"),
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (!res.ok || String(json.success) === "false") throw new Error(json.message || `HTTP ${res.status}`);
      setState({ kind: "sent" });
      form.reset();
    } catch {
      setState({ kind: "error", message: "502 // DISPATCH_FAILED. Use the email channel on the left." });
    }
  };

  const label = "mb-2 block font-mono text-[11px] tracking-[0.08em] text-slate";

  if (state.kind === "sent") {
    return (
      <div className="flex min-h-[420px] flex-col justify-center border border-line-strong bg-surface p-6 sm:p-8" role="status">
        <p className="font-mono text-[13px] text-ok">200 OK // MESSAGE_DISPATCHED</p>
        <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-slate">
          Received. Expect a reply at the address you entered. If it is time-sensitive, email directly.
        </p>
        <button type="button" onClick={() => setState({ kind: "idle" })} className="btn btn-sm mt-8 self-start">
          [SEND ANOTHER]
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false} aria-describedby="form-status">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>
            NAME
          </label>
          <input id="f-name" name="name" required autoComplete="name" maxLength={120} className="field" placeholder="Ada Lovelace" />
        </div>
        <div>
          <label htmlFor="f-email" className={label}>
            EMAIL
          </label>
          <input
            id="f-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            className="field"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <fieldset>
        <legend className={label}>INQUIRY TYPE</legend>
        <div className="grid grid-cols-1 gap-px border border-line-strong bg-line-strong sm:grid-cols-3">
          {inquiryTypes.map((t, i) => (
            <label
              key={t}
              className="relative flex cursor-pointer items-center gap-2 bg-obsidian px-3 py-3 font-mono text-[12px] text-slate transition-colors duration-150 hover:text-ink has-[:checked]:bg-surface-2 has-[:checked]:text-cyan has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-cyan"
            >
              <input type="radio" name="inquiry_type" value={t} defaultChecked={i === 0} className="peer sr-only" required />
              <span className="inline-block size-2 border border-current peer-checked:bg-cyan" aria-hidden="true" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="f-brief" className={label}>
          PROJECT BRIEF
        </label>
        <textarea
          id="f-brief"
          name="brief"
          required
          rows={6}
          maxLength={4000}
          className="field resize-y"
          placeholder="What are you building, what is the timeline, and where do I fit in?"
        />
      </div>

      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p
          id="form-status"
          aria-live="polite"
          className={cx("font-mono text-[11.5px]", state.kind === "error" ? "text-warn" : "text-dim")}
        >
          {state.kind === "sending" && (
            <>
              POST /inquiry<span className="caret">_</span>
            </>
          )}
          {state.kind === "error" && state.message}
          {state.kind === "idle" && "No account, no tracking. See /privacy-policy."}
        </p>
        <button type="submit" disabled={state.kind === "sending"} className="btn btn-primary disabled:opacity-60">
          {state.kind === "sending" ? "DISPATCHING..." : "SEND INQUIRY ->"}
        </button>
      </div>
    </form>
  );
}
