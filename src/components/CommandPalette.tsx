"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { isPlaceholder, nav, profile, projects } from "@/data/portfolio";
import { cx } from "@/lib/cx";

type Command = {
  id: string;
  group: "JUMP" | "SYSTEMS" | "ACTIONS" | "PAGES";
  label: string;
  hint: string;
  run: () => void | Promise<void>;
};

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    triggerRef.current?.focus();
  }, []);

  const go = useCallback(
    (href: string) => {
      close();
      router.push(href);
    },
    [close, router],
  );

  const openExternal = useCallback(
    (href: string) => {
      close();
      window.open(href, "_blank", "noopener,noreferrer");
    },
    [close],
  );

  const commands = useMemo<Command[]>(() => {
    const list: Command[] = [
      { id: "top", group: "JUMP", label: "Identity & bio", hint: "[00]", run: () => go("/#main") },
      ...nav.map<Command>((n) => ({
        id: `nav-${n.index}`,
        group: "JUMP",
        label: n.label,
        hint: `[${n.index}]`,
        run: () => go(n.href),
      })),
      ...projects.map<Command>((p) => {
        const primary = p.links[0];
        return {
          id: `proj-${p.slug}`,
          group: "SYSTEMS",
          label: `${p.name}: ${primary.kind === "deployment" ? "open deployment" : "view source"}`,
          hint: primary.kind === "deployment" ? "LIVE" : "REPO",
          run: () => (isPlaceholder(primary.href) ? go(`/#${p.slug}`) : openExternal(primary.href)),
        };
      }),
      {
        id: "copy-email",
        group: "ACTIONS",
        label: "Copy email address",
        hint: "CLIPBOARD",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setFlash("COPIED_TO_CLIPBOARD");
            window.setTimeout(() => {
              setFlash(null);
              close();
            }, 700);
          } catch {
            setFlash("CLIPBOARD_UNAVAILABLE");
          }
        },
      },
      {
        id: "github",
        group: "ACTIONS",
        label: "Open GitHub profile",
        hint: "EXT",
        run: () => openExternal(`https://github.com/${profile.githubUsername}`),
      },
      { id: "linkedin", group: "ACTIONS", label: "Open LinkedIn", hint: "EXT", run: () => openExternal(profile.linkedinUrl) },
      { id: "resume", group: "ACTIONS", label: "Open resume.pdf", hint: "PDF", run: () => openExternal(profile.resumePath) },
      { id: "inquiry", group: "ACTIONS", label: "Start an inquiry", hint: "[04]", run: () => go("/#inquiry") },
      { id: "privacy", group: "PAGES", label: "Privacy policy", hint: "/privacy-policy", run: () => go("/privacy-policy") },
      { id: "terms", group: "PAGES", label: "Terms of use", hint: "/terms", run: () => go("/terms") },
    ];
    return list;
  }, [go, openExternal, close]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label} ${c.hint}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Global shortcut: Cmd+K / Ctrl+K toggles.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(Math.max(0, filtered.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      // Keep focus inside the dialog: the input is the only tab stop.
      e.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        className="flex items-center gap-2 border-l border-line px-3 font-mono text-[11.5px] tracking-[0.06em] text-slate transition-colors duration-150 hover:bg-surface hover:text-cyan sm:px-4"
      >
        <span className="lg:hidden">MENU</span>
        <span className="text-ink">[⌘K]</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]">
          <div className="absolute inset-0 bg-obsidian/80" onClick={close} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick jump"
            className="relative w-full max-w-[620px] border border-line-strong bg-surface shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <span className="font-mono text-[12px] text-cyan" aria-hidden="true">
                &gt;
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={filtered[active] ? `${listId}-${filtered[active].id}` : undefined}
                aria-autocomplete="list"
                placeholder="jump to section, project or action..."
                className="h-12 w-full bg-transparent font-mono text-[14px] text-ink placeholder:text-dim focus:outline-none"
                spellCheck={false}
                autoComplete="off"
              />
              <kbd className="hidden border border-line-strong px-1.5 py-0.5 font-mono text-[10px] text-slate sm:inline">ESC</kbd>
            </div>

            <ul ref={listRef} id={listId} role="listbox" aria-label="Commands" className="max-h-[52vh] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <li className="px-4 py-6 font-mono text-[12px] text-slate">404 // NO_MATCHING_COMMAND</li>
              )}
              {filtered.map((c, i) => {
                const showGroup = c.group !== lastGroup;
                lastGroup = c.group;
                return (
                  <li key={c.id} role="presentation">
                    {showGroup && (
                      <div className="px-4 pb-1 pt-3 font-mono text-[10px] tracking-[0.1em] text-dim" role="presentation">
                        {c.group}
                      </div>
                    )}
                    <div
                      id={`${listId}-${c.id}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => c.run()}
                      className={cx(
                        "mx-2 flex cursor-pointer items-center justify-between gap-4 border-l-2 px-3 py-2.5 font-mono text-[13px] transition-colors duration-100",
                        i === active ? "border-cyan bg-surface-2 text-ink" : "border-transparent text-slate",
                      )}
                    >
                      <span className="truncate">{c.label}</span>
                      <span className={cx("shrink-0 text-[10.5px]", i === active ? "text-cyan" : "text-dim")}>{c.hint}</span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10.5px] text-dim">
              <span>
                <span className="text-slate">UP/DOWN</span> navigate &nbsp; <span className="text-slate">ENTER</span> run
              </span>
              <span aria-live="polite" className={flash ? "text-cyan" : ""}>
                {flash ?? `${filtered.length} RESULTS`}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
