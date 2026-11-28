"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { cx } from "@/lib/cx";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * The portrait is naturally colored in light mode and monochrome with a
 * cursor-tracking color lens in dark mode.
 *
 * Cursor coordinates are written straight to CSS custom properties inside a
 * requestAnimationFrame callback: no React state, no re-renders, no layout reads
 * per move. The color layer is clipped with clip-path and the ring moves with
 * transform only, so each frame costs a style recalc and a repaint of one layer,
 * with zero layout passes. (No live text readout on purpose: changing text would
 * force a layout every frame.)
 */
export function PhotoLens({ src, alt, sizes, priority = false, className }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const frame = useRef<number | null>(null);

  const flush = useCallback(() => {
    frame.current = null;
    const el = rootRef.current;
    if (!el) return;
    const { x, y } = pos.current;
    el.style.setProperty("--lens-x", `${x}px`);
    el.style.setProperty("--lens-y", `${y}px`);
  }, []);

  const track = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      // Children are pointer-events:none, so offsetX/Y are always relative to the figure.
      pos.current.x = e.nativeEvent.offsetX;
      pos.current.y = e.nativeEvent.offsetY;
      if (frame.current === null) frame.current = requestAnimationFrame(flush);
    },
    [flush],
  );

  const setActive = useCallback((on: boolean) => {
    const el = rootRef.current;
    if (!el) return;
    el.dataset.active = on ? "true" : "false";
  }, []);

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  return (
    <figure
      ref={rootRef}
      data-active="false"
      className={cx("viewfinder lens relative w-full overflow-hidden border border-line-strong bg-obsidian", className)}
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        track(e);
        flush(); // place the lens before it starts growing, so it never sweeps in from a corner
        setActive(true);
      }}
      onPointerMove={track}
      onPointerLeave={() => setActive(false)}
      onPointerDown={(e) => {
        // Touch: press and hold to reveal under the finger. A scroll gesture cancels it.
        if (e.pointerType !== "touch") return;
        track(e);
        flush();
        setActive(true);
      }}
      onPointerUp={(e) => e.pointerType === "touch" && setActive(false)}
      onPointerCancel={() => setActive(false)}
    >
      <span className="vf-b" aria-hidden="true" />

      {/* Base layer: high-contrast monochrome */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        className="lens-base pointer-events-none select-none object-contain scale-[0.92]"
      />

      {/* Color layer: same image and srcset (one download), revealed only inside the lens */}
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes={sizes}
        loading="eager"
        draggable={false}
        className="lens-color pointer-events-none select-none object-contain scale-[0.92]"
      />

      {/* Lens outline: transform-only, composited */}
      <span className="lens-ring pointer-events-none absolute left-0 top-0 z-[1]" aria-hidden="true" />

      <figcaption className="photo-caption-gradient pointer-events-none absolute inset-x-0 bottom-0 z-[1] flex justify-between px-4 pb-3 pt-10 font-mono text-[10px] tracking-[0.08em] text-slate">
        <span className="pl-5">K.PATIL</span>
        {/* Swapped by CSS on [data-active]: changes only when the lens opens or closes. */}
        <span className="pr-5" aria-hidden="true">
          <span className="lens-idle">FRAME_01 // B&amp;W</span>
          <span className="lens-live text-cyan">LENS // COLOR</span>
        </span>
      </figcaption>
    </figure>
  );
}
