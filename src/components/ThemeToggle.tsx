"use client";

import { useRef, useState } from "react";

type Theme = "dark" | "light";

const THUMB_TRAVEL = 48;

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const [reveal, setReveal] = useState<{ theme: Theme; x: number; y: number; diameter: number } | null>(null);
  const drag = useRef<{ startX: number; moved: boolean; pointerId: number } | null>(null);
  const suppressClick = useRef(false);

  function changeTheme(nextTheme: Theme, button: HTMLButtonElement) {
    if (nextTheme === theme || reveal) return;

    const icon = button.querySelector<SVGElement>(`[data-theme-icon="${nextTheme}"]`);
    const bounds = (icon ?? button).getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
      return;
    }

    const farthestX = Math.max(x, window.innerWidth - x);
    const farthestY = Math.max(y, window.innerHeight - y);
    const diameter = Math.ceil(2 * Math.hypot(farthestX, farthestY));
    setTheme(nextTheme);
    setReveal({ theme: nextTheme, x, y, diameter });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    drag.current = { startX: event.clientX, moved: false, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    if (gesture?.pointerId !== event.pointerId) return;
    if (Math.abs(event.clientX - gesture.startX) > 6) gesture.moved = true;
    const bounds = event.currentTarget.getBoundingClientRect();
    const offset = event.clientX - bounds.left - 18;
    setDragOffset(Math.max(0, Math.min(THUMB_TRAVEL, offset)));
  }

  function handlePointerUp(event: React.PointerEvent<HTMLButtonElement>) {
    const gesture = drag.current;
    drag.current = null;
    setDragOffset(null);
    if (!gesture?.moved) return;

    suppressClick.current = true;
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 0);
    const bounds = event.currentTarget.getBoundingClientRect();
    const nextTheme = event.clientX >= bounds.left + bounds.width / 2 ? "light" : "dark";
    changeTheme(nextTheme, event.currentTarget);
  }

  return (
    <>
      <button
        type="button"
        role="switch"
        aria-checked={theme === "light"}
        aria-label="Color theme. Drag the moon toward the sun to switch to light mode."
        title="Drag between moon and sun to change theme"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          drag.current = null;
          setDragOffset(null);
        }}
        onClick={(event) => {
          if (suppressClick.current) {
            suppressClick.current = false;
            return;
          }
          changeTheme(theme === "dark" ? "light" : "dark", event.currentTarget);
        }}
        className="theme-toggle relative flex h-9 w-[88px] shrink-0 touch-pan-y items-center justify-between border border-line-strong px-2.5 text-ink transition-colors hover:border-cyan disabled:cursor-wait"
        disabled={Boolean(reveal)}
      >
        <svg data-theme-icon="dark" aria-hidden="true" viewBox="0 0 24 24" className="relative z-[1] size-4 fill-current">
          <path d="M20.1 15.3A8.3 8.3 0 0 1 8.7 3.9 8.5 8.5 0 1 0 20.1 15.3Z" />
        </svg>
        <svg data-theme-icon="light" aria-hidden="true" viewBox="0 0 24 24" className="relative z-[1] size-4">
          <circle cx="12" cy="12" r="3.7" fill="currentColor" />
          <path d="M12 1.8v2.1M12 20.1v2.1M4.8 4.8l1.5 1.5m11.4 11.4 1.5 1.5M1.8 12h2.1m16.2 0h2.1M4.8 19.2l1.5-1.5M17.7 6.3l1.5-1.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
        <span
          aria-hidden="true"
          className={`theme-toggle-thumb absolute left-1 top-1 size-7 bg-cyan ${dragOffset === null ? "transition-transform duration-100" : ""}`}
          style={{ transform: `translateX(${dragOffset ?? (theme === "light" ? THUMB_TRAVEL : 0)}px)` }}
        />
      </button>
      {reveal && (
        <div
          aria-hidden="true"
          className="theme-reveal"
          style={{
            left: reveal.x,
            top: reveal.y,
            width: reveal.diameter,
            height: reveal.diameter,
            backgroundColor: reveal.theme === "light" ? "var(--theme-light-background)" : "var(--theme-dark-background)",
          }}
          onAnimationEnd={() => {
            document.documentElement.dataset.theme = reveal.theme;
            setTheme(reveal.theme);
            setReveal(null);
          }}
        />
      )}
    </>
  );
}
